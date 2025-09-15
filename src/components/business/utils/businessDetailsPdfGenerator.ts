import jsPDF from 'jspdf';
import { FormValues } from '@/types/business-details';

export const generateBusinessDetailsPDF = (data: FormValues): jsPDF => {
  const pdf = new jsPDF();
  pdf.setFont('helvetica');
pdf.setFontSize(12);
pdf.setTextColor(0, 0, 0);

  let yPosition = 20;
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
const contentLeft = margin + 10;
const contentWidth = pageWidth - contentLeft - margin;
  
  // Helper function to add new page if needed
  const checkPageSpace = (requiredSpace: number = 30) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      pdf.addPage();
      yPosition = margin;
    }
  };

  // Helper function to wrap text
  const wrapText = (text: string, maxWidth: number, fontSize: number = 10): string[] => {
    pdf.setFontSize(fontSize);
    return pdf.splitTextToSize(text, maxWidth);
  };

  // Helper function to add a section header
const addSectionHeader = (title: string) => {
  checkPageSpace(35);

  yPosition += 2; // Tighter spacing above the header

  // Style
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(0, 74, 173); // Blue

  // Center the title
  const titleWidth = pdf.getTextWidth(title);
  pdf.text(title, (pageWidth - titleWidth) / 2, yPosition);

  yPosition += 3; // Padding between title and underline

  // Underline
  pdf.setDrawColor(0); // Black
  pdf.setLineWidth(0.3);
  pdf.line(margin, yPosition, pageWidth - margin, yPosition);

  yPosition += 6; // Space after underline before body text
};

  // Helper function to add a field
const addField = (label: string, value: string | string[] | undefined | null) => {
  if (!value || (Array.isArray(value) && value.length === 0)) return;

  checkPageSpace(15);

  // Label
  pdf.setFontSize(13); // was 10
pdf.setFont('helvetica', 'bold');
pdf.setTextColor(60, 60, 60);
pdf.text(`${label}:`, margin, yPosition);
yPosition += 6; // was 4

  // Value
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(0, 0, 0);

  if (Array.isArray(value)) {
    value.forEach(item => {
      if (item) {
        checkPageSpace(10);
        pdf.text(`• ${item}`, contentLeft, yPosition);
        yPosition += 5;
      }
    });
  } else {
const lines = wrapText(String(value), contentWidth, 12);
lines.forEach(line => {
  checkPageSpace(10); // Allow more room per line
  pdf.text(line, contentLeft, yPosition); // consistent indent with bullets
  yPosition += 7; // Increased from 5 for looser line spacing
});
  }

  yPosition += 2; // tight final gap
};

  // Main title
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(0, 74, 173);
  const title = 'Business Center Report';
const titleWidth = pdf.getTextWidth(title);
pdf.text(title, (pageWidth - titleWidth) / 2, yPosition);
  yPosition += 10;

  // Generated date
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(100, 100, 100);
  const generatedText = `Generated: ${new Date().toLocaleDateString()}`;
const textWidth = pdf.getTextWidth(generatedText);
pdf.text(generatedText, pageWidth - margin - textWidth, yPosition);
  yPosition += 10;

  // Basic Information Section
  addSectionHeader('Basic Information');
  addField('Company Name', data.company_name);
  addField('Address Line 1', data.address_line1);
  addField('Address Line 2', data.address_line2);
  addField('City', data.city);
  addField('State', data.state);
  addField('Zip Code', data.zip_code);
  addField('Website URL', data.website_url);
  addField('Business Email', data.business_email);
  addField('Phone Number', data.phone_number);
 
  // Brand Details Section
  addSectionHeader('Brand Details');
  addField('Slogan/Tagline', data.slogan_tagline);
  addField('Mission Statement', data.mission_statement);
  addField('Vision Statement', data.vision_statement);
  addField('Target Audience', data.target_audience);
  addField('Value Propositions', data.value_propositions);
  addField('Company Overview', data.company_overview_brand);
  addField('Core Capabilities', data.core_capabilities);
  addField('Differentiators', data.differentiators);
  addField('Products Offered', data.products_offered);
  addField('Core Values', data.core_values);
  addField('Unique Selling Proposition', data.usp);
  addField('Past Performance', data.past_performance);
  addField('LinkedIn', data.social_linkedin);
  addField('Twitter', data.social_twitter);
  addField('Facebook', data.social_facebook);
  addField('Instagram', data.social_instagram);

  // Company Details Section
  addSectionHeader('Company Details');
  addField('Contact Person Name', data.contact_person_name);
  addField('Contact Person Email', data.contact_person_email);
  addField('Contact Person Phone', data.contact_person_phone);
  addField('Contact Person LinkedIn', data.contact_person_linkedin);
  addField('Business Type', data.business_type);
  addField('Formation Date', data.formation_date ? data.formation_date.toLocaleDateString() : undefined);
  addField('Full-time Employees', data.full_time_employees);
  addField('Part-time Employees', data.part_time_employees);
  addField('Annual Revenue', data.annual_revenue);
  addField('Annual Revenue Goal', data.annual_revenue_goal);
  addField('Company Overview', data.company_overview);
  addField('Company Bio', data.company_bio);
  addField('Industry Focus', data.industry_focus);
  addField('Other Industry', data.other_industry);
  
  // Compliance & IDs Section
  addSectionHeader('Compliance & Regulatory Information');
  addField('EIN', data.ein);
  addField('DUNS Number', data.duns_number);
  addField('Unique Entity ID (UEI)', data.uei);
  addField('CAGE Code', data.cage_code);
  addField('SAM.gov Status', data.sam_gov_status);
  addField('NAICS Codes', data.naics_codes);
  addField('SIC Codes', data.sic_codes);
  addField('PSC Codes', data.psc_codes);
 
  // Email Signature Section (if data exists)
  if (data.email_signature_name || data.email_signature_title || data.email_signature_company || 
      data.email_signature_phone || data.email_signature_email) {
    addSectionHeader('Email Signature Information');
    addField('Name', data.email_signature_name);
    addField('Title', data.email_signature_title);
    addField('Company', data.email_signature_company);
    addField('Phone', data.email_signature_phone);
    addField('Email', data.email_signature_email);
  }

  // Footer on all pages
  const pageCount = pdf.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(8);
    pdf.setTextColor(100, 100, 100);
    pdf.text('BIDBridgeVen™ Business Center Report', margin, pageHeight - 10);
    pdf.text(`Page ${i} of ${pageCount}`, pageWidth - 40, pageHeight - 10);
  }

  return pdf;
};
