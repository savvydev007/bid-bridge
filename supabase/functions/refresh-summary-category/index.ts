
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

// Define our category fields for extraction
const categoryConfig = {
  "Timeline & Key Dates": ["Proposal Due", "Questions Due", "Award Date", "Contract Start", "Contract End"],
  "Proposal Submission": ["File Type", "Copy Count", "Submission Portal", "Submission Method", "Delivery Address"],
  "Contact & Communication": ["Contact Name", "Phone", "Email", "Q&A Instructions", "Communication Restrictions"],
  "Scope & Deliverables": ["Services Required", "KPIs", "Milestones", "Project Timeline", "Required Outputs"],
  "Eligibility & Qualifications": ["Business Type", "Licenses", "Insurance", "Experience", "Certifications"],
  "Financial & Pricing": ["Budget Cap", "Payment Terms", "Reimbursement", "Pricing Structure", "Invoicing Schedule"],
  "Evaluation & Award": ["Scoring Criteria", "Weighting", "Protest Process", "Award Justification", "Review Timeline"],
  "Pre-Bid Activities": ["Meeting Required", "Date", "Location", "Registration", "Site Visit"],
  "Location & Service Area": ["Address", "Region", "Virtual/In-person", "Service Area Boundaries", "Facilities Access"],
  "Contract Terms & Clauses": ["Term Length", "Renewal", "Termination", "Indemnification", "Intellectual Property"],
  "Bonding & Risk": ["Bid Bond", "Penalties", "Performance Bond", "Security Requirements", "Risk Allocation"],
  "Compliance & Reporting": ["Audits", "Monthly Reporting", "Certifications", "Regulatory Requirements", "Standards"],
  "Disputes": ["Protest Deadline", "Appeal Procedures", "Resolution Method", "Governing Law", "Jurisdiction"],
  "Reference & History": ["Incumbent Info", "Past Award Amount", "Prior Contract Period", "Agency Experience"],
  "Other Information": ["Forms", "Templates", "Special Instructions", "Additional Resources", "Other Requirements"]
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { projectId, documentId, category, keywords, existingSummary } = await req.json();
    
    // console.log('Refreshing category:', category);
    // console.log('With keywords:', keywords);
    // console.log('Project ID:', projectId);
    // console.log('Document ID:', documentId);
    
    if (!projectId || !documentId || !category) {
      throw new Error('Missing required parameters');
    }
    
    if (!openAIApiKey) {
      throw new Error('OpenAI API key is not configured');
    }
    
    // Initialize Supabase client
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    
    // First, get the document content
    const { data: documentData, error: documentError } = await supabase
      .from('knowledge_bank_documents')
      .select('content, cleaned_rfp_text')
      .eq('id', documentId)
      .maybeSingle();
    
    if (documentError) {
      throw new Error(`Error fetching document: ${documentError.message}`);
    }
    
    if (!documentData) {
      throw new Error('Document not found');
    }
    
    // Get document content
    const content = documentData.cleaned_rfp_text || documentData.content;
    if (!content || content.length < 50) {
      throw new Error('Document has insufficient content');
    }
    
    // Determine which fields to extract based on the category
    const normalizedCategory = Object.keys(categoryConfig).find(
      key => key.toLowerCase() === category.toLowerCase()
    ) || category;
    
    const fieldsToExtract = categoryConfig[normalizedCategory] || [];
    
    // Build the prompt based on keywords and fields
    let prompt = `
You are analyzing a government RFP document. Refresh the analysis for the category "${category}".

Document content:
${content.substring(0, 15000)}

${keywords && keywords.length > 0 ? `Focus on these keywords: ${keywords.join(', ')}` : ''}

Please provide the following in JSON format:
1. A one-line summary of the key information for this category
2. A list of 3-5 relevant keywords
3. Extract specific field values based on semantic understanding (not just keyword matching)

For these specific fields, extract the actual value/answer from the document (if present):
${fieldsToExtract.join(', ')}

Return ONLY a JSON object with this structure:
{
  "summary": "One-sentence summary about ${category}",
  "keywords": ["keyword1", "keyword2", "keyword3"],
  "fields": {
    "Field Name 1": "extracted value",
    "Field Name 2": "extracted value",
    ...
  }
}

If a field cannot be found in the document, omit it from the JSON structure entirely rather than returning empty values.
`;

    // Call OpenAI API
    const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are an expert in analyzing government RFP documents.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 1000,
      }),
    });

    const openAIData = await openAIResponse.json();
    
    if (!openAIData.choices || !openAIData.choices[0] || !openAIData.choices[0].message) {
      console.warn(`Invalid OpenAI response for category ${category}:`, openAIData);
      throw new Error('Failed to get a valid response from OpenAI');
    }

    // Parse the JSON response
    const responseText = openAIData.choices[0].message.content;
    let jsonMatch = responseText.match(/\{[\s\S]*\}/);
    let categoryResult;
    
    if (jsonMatch) {
      categoryResult = JSON.parse(jsonMatch[0]);
    } else {
      categoryResult = JSON.parse(responseText);
    }
    
    // Create the refreshed category data
    const refreshedCategory = {
      summary: categoryResult.summary || `No information found for ${category}.`,
      keywords: Array.isArray(categoryResult.keywords) ? categoryResult.keywords : [],
      fields: categoryResult.fields || {}
    };
    
    // Update the existing summary with the refreshed category
    const updatedSummary = {
      ...existingSummary,
      [category]: refreshedCategory
    };
    
    // Store the updated summary
    const { error: updateError } = await supabase
      .from('smart_summaries')
      .update({
        summary_data: updatedSummary,
        updated_at: new Date().toISOString()
      })
      .eq('project_id', projectId)
      .eq('document_id', documentId);
    
    if (updateError) {
      throw new Error(`Failed to update smart summary: ${updateError.message}`);
    }
    
    // Return the updated data
    return new Response(
      JSON.stringify({
        success: true,
        data: { [category]: refreshedCategory }
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error refreshing category:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || 'An unexpected error occurred'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
