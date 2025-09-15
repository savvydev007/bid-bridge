import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1';
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface EmailDocumentsRequest {
  recipients: string[];
  ccRecipients?: string[];
  bccRecipients?: string[];
  subject: string;
  message: string;
  documents: Array<{
    id: string;
    name: string;
    fileUrl: string;
    fileSize: number;
    fileType: string;
  }>;
}

const handler = async (req: Request): Promise<Response> => {
  console.log('=== Email function called ===');
  console.log('Method:', req.method);
  console.log('URL:', req.url);
  console.log('Headers:', Object.fromEntries(req.headers.entries()));

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    console.log('Handling OPTIONS request');
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Read the raw request body
    const rawBody = await req.text();
    console.log('Raw request body length:', rawBody.length);
    console.log('Raw request body:', rawBody);
    
    if (!rawBody || rawBody.trim().length === 0) {
      console.error('Empty request body received');
      return new Response(JSON.stringify({ 
        success: false,
        error: 'Empty request body' 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    let requestData: EmailDocumentsRequest;
    try {
      requestData = JSON.parse(rawBody);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      return new Response(JSON.stringify({ 
        success: false,
        error: 'Invalid JSON in request body' 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const { recipients, ccRecipients = [], bccRecipients = [], subject, message, documents } = requestData;

    console.log('Parsed request data:', { 
      recipientsCount: recipients?.length, 
      ccRecipientsCount: ccRecipients?.length,
      bccRecipientsCount: bccRecipients?.length,
      subject, 
      documentsCount: documents?.length
    });

    // Check for RESEND_API_KEY
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error('RESEND_API_KEY not found in environment');
      return new Response(JSON.stringify({ 
        success: false,
        error: 'Email service not configured - missing RESEND_API_KEY' 
      }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const resend = new Resend(resendApiKey);

    // Get authorization header
    const authHeader = req.headers.get('Authorization');
    // console.log('Auth header present:', !!authHeader);

    // Create Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Supabase configuration missing');
      return new Response(JSON.stringify({ 
        success: false,
        error: 'Supabase configuration missing' 
      }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let user = null;
    let senderName = 'VendorVault'; // Default fallback
    
    // Try to get user from session if auth header is present
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const { data: { user: sessionUser }, error: userError } = await supabase.auth.getUser(token);
      
      if (userError) {
        console.error('User auth error:', userError);
      } else {
        user = sessionUser;
        console.log('Authenticated user:', user?.id);
        
        // Try to get user's full name for the sender field
        if (user?.id) {
          try {
            // First try user_profiles table (for admin users)
            const { data: adminProfile, error: adminError } = await supabase
              .from('user_profiles')
              .select('full_name')
              .eq('user_id', user.id)
              .single();

            if (!adminError && adminProfile?.full_name) {
              senderName = adminProfile.full_name;
              console.log('Using admin profile name:', senderName);
            } else {
              // Fallback to organization_users table
              const { data: orgUser, error: orgError } = await supabase
                .from('organization_users')
                .select('full_name')
                .eq('user_id', user.id)
                .single();

              if (!orgError && orgUser?.full_name) {
                senderName = orgUser.full_name;
                console.log('Using organization user name:', senderName);
              } else {
                console.log('No full name found, using default sender name');
              }
            }
          } catch (nameError) {
            console.error('Error fetching user name:', nameError);
            // Keep default senderName
          }
        }
      }
    }

    // Validate input
    if (!recipients || recipients.length === 0) {
      return new Response(JSON.stringify({ 
        success: false,
        error: "At least one recipient is required" 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    if (!documents || documents.length === 0) {
      return new Response(JSON.stringify({ 
        success: false,
        error: "At least one document is required" 
      }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    console.log(`Processing email for ${recipients.length} recipients with ${documents.length} documents`);
    console.log('Email will be sent from:', senderName);

    // Build email content - always send as download links
    let emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        ${message ? `<p style="margin-bottom: 20px;">${message}</p>` : ''}
        
        <h3 style="color: #007bff; margin-bottom: 15px;">Documents Included:</h3>
        <ul style="margin-bottom: 30px;">
    `;

    documents.forEach(doc => {
      const sizeFormatted = formatFileSize(doc.fileSize);
      emailContent += `
        <li style="margin-bottom: 10px;">
          <strong>${doc.name}</strong> (${sizeFormatted})
          <br>
          <a href="${doc.fileUrl}" style="color: #007bff; text-decoration: none;" target="_blank">
            📥 Download Document
          </a>
        </li>
      `;
    });

    emailContent += `
        </ul>
        
        <p style="color: #666; font-size: 14px;"><em>Note: Download links are secure and may expire after a certain period.</em></p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #888; font-size: 12px;">
          This email was sent from VendorVault Document Management System.
        </p>
      </div>
    `;

    // Prepare email data with dynamic sender name and CC/BCC support
    const emailData: any = {
      from: `${senderName} <noreply@bidbridgeven.com>`,
      to: recipients,
      subject: subject,
      html: emailContent,
    };

    // Add CC recipients if provided
    if (ccRecipients && ccRecipients.length > 0) {
      emailData.cc = ccRecipients;
    }

    // Add BCC recipients if provided
    if (bccRecipients && bccRecipients.length > 0) {
      emailData.bcc = bccRecipients;
    }

    // Send email
    // console.log('Sending email...');
    const emailResponse = await resend.emails.send(emailData);
    // console.log("Email sent successfully:", emailResponse);

    // Try to log to database if user is authenticated
    if (user) {
      try {
        const { data: emailLog, error: logError } = await supabase
          .from('email_logs')
          .insert({
            user_id: user.id,
            recipients: [...recipients, ...(ccRecipients || []), ...(bccRecipients || [])],
            subject,
            message: message || null,
            delivery_method: 'links', // Always use links now
            status: 'sent'
          })
          .select()
          .single();

        if (!logError && emailLog) {
          // Log document attachments
          const documentAttachments = documents.map(doc => ({
            email_log_id: emailLog.id,
            document_id: doc.id,
            document_name: doc.name,
            file_size: doc.fileSize
          }));

          await supabase
            .from('email_document_attachments')
            .insert(documentAttachments);
        }
      } catch (dbError) {
        console.error('Database logging error (non-critical):', dbError);
        // Don't fail the email send if logging fails
      }
    }

    const totalRecipients = recipients.length + (ccRecipients?.length || 0) + (bccRecipients?.length || 0);

    return new Response(JSON.stringify({
      success: true,
      messageId: emailResponse.data?.id,
      recipientCount: totalRecipients,
      documentCount: documents.length
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });

  } catch (error: any) {
    console.error("Error in send-vendor-documents function:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
}

serve(handler);
