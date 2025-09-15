export function getPrompt(): { summary: string, rule: string, categories: string[] } {
  const summary = `
    You are an AI trained to extract structured information from government RFPs, NOFOs, and grant documents.
    Your task is to return a structured, category-specific summary that is clear, detailed, accurate, and complete, based strictly on the provided prompts.
    All extractions must reflect only what is explicitly stated in the document.`;
  
  const rule = `
    Follow these rules carefully:
    1. Use semantic pattern recognition
      Identify relevant content even when the field label differs (e.g., "Issuing Entity" = "Agency Name").
    2. Extract from all content types
      - Body text
      - Bullet points
      - Tables
      - Boxed sections
      - Sidebars and marginal notes
      - Footnotes and appendices
    3. Combine fragmented values
      If a detail appears in multiple places (e.g., contract duration listed in both Scope and Terms), combine to return the most complete version.
    4. Respect document hierarchy
      Prioritize boxed content, key tables, or summary sections as authoritative even if content appears elsewhere.
    5. Do not infer or hallucinate
      Extract only what is written. If a field is truly missing after thorough review, return: Not mentioned.
    6. Return the most specific version
      When multiple options are listed, choose the most specific and clearly stated value (e.g., "36 months with one optional 12-month extension").
    7. Maintain requested field format exactly
      Use the correct unit or structure (e.g., MM/DD/YYYY, number of years, table, list, URL, etc.) as defined in the prompt.
    8. Honor prompt order
      Return results in the same order as the prompts, and only include the value. Do not rewrite the prompt or add an explanation.
    9. Follow structured response format
      - Use "###" for main section headers (e.g., "### Contact Information")
      - EVERY field name MUST start with "##" (e.g., "## Solicitation Title", "## Agency", "## Contact Person")
      - Place field values on the next line after the field name
      - For multi-line values, indent subsequent lines with two spaces
      - ONLY include source pages when the field value is NOT "Not mentioned"
      - Source page format must be consistent: "# Source: Page X, [Section Name] section"
      - Example format:
        ### Contact Information
        ## Official Contact Person Name
        Jennifer McLain Hiramoto
        # Source: Page 2, Contact Information section

        ## Alternate Point of Contact
        Not mentioned

        ## Contact Title & Role
        Principal Economic Development Officer
        # Source: Page 3, Staff Directory section

        ## Submission Address or Portal Link
        City of Glendale- Economic Development Division
        633 East Broadway, Suite 201
        Glendale, CA 91206
        ATTN: Jennifer McLain Hiramoto, Principal Economic Development Officer
        # Source: Page 2, Submission Instructions section
    `;

  const categories = [
    `
      Basic Information

      This section captures the core identifying details of the solicitation, including its official title, issuing agency, solicitation number, 
      type (e.g., RFP, RFQ), due date, anticipated start date, and contract duration. These elements establish the foundational context of the 
      opportunity and are typically found at the beginning of the document or within header sections.

      Prompts: 
      Solicitation Title
      Description: What is the full, exact title or project name listed on the cover page, header, or opening section of the document? Use the version with the most detail.
      Format: Exact title text (no edits)
      Response:

      Agency
      Description: What is the full legal name of the agency, department, or issuing authority? Pull from the header or signature block if needed.
      Format: Full agency or department name
      Response:

      Solicitation Number
      Description: What is the official solicitation or reference number assigned to this bid? Extract exactly as written, including dashes or prefixes.
      Format: Alphanumeric code (no alterations)
      Response:

      Type
      Description: What is the official solicitation type label (e.g., RFP, RFQ, IFB, NOFO) as listed on the document?
      Format: Exact abbreviation used in the document
      Response:

      Due Date
      Description: What is the final proposal submission deadline, including the exact date the bid is due? Use the clearest, most specific date listed.
      Format: MM/DD/YYYY
      Response:

      Expected Start Date
      Description: What is the anticipated start date for the contract or project if awarded? Pull from contract schedule or implementation timeline.
      Format: MM/DD/YYYY
      Response:

      Contract Duration
      Description: What is the exact stated duration of the contract, including any base period and option years? Combine parts if duration is split across sections.
      Format: Time period (e.g., "3 years" or "2 years with a 1-year renewal option")
      Response:
    `,`
      Contact Information

      Category Overview: A listing of official points of contact for the solicitation, typically including the Contracting Officer 
      and/or Technical POC. Includes names, titles, email addresses, and sometimes phone numbers. This section may also specify 
      whether communication outside the designated contacts is prohibited.

      Prompt: 
      Official Contact Person Name
      Description: What is the full legal name (first and last) of the designated contact person listed in the solicitation for vendor communication? Use the name as written in the document.
      Format: Full name (first and last, no edits)
      Response:

      Contact Title & Role
      Description: What is the official job title and stated role of the contact person named in the RFP? Use the language from the document header or contact section.
      Format: Title and role (e.g., "Procurement Specialist – Primary Vendor Liaison")
      Response:

      Alternate Point of Contact
      Description: Is an additional or backup contact person listed anywhere in the document? If so, provide their full name, title, and email address.
      Format: Name, title, and email address – or state "Not mentioned"
      Response:

      Vendor Question Submission Process
      Description: What are the specific instructions for submitting vendor questions? Include method (email, portal), contact info, and deadline if available.
      Format: Email address, portal link, or mail instructions + deadline if listed
      Response:

      Proposal Submission Email
      Description: What is the official email address vendors must use to submit final proposals? If not applicable, indicate "Not applicable."
      Format: Email address (exactly as listed in the document)
      Response:

      Submission Address or Portal Link
      Description: What is the precise location where proposals must be submitted — either a physical mailing address or a URL for an online submission portal?
      Format: Full address or submission URL
      Response:

      Electronic Version/Access Link
      Description: Is a downloadable or online link provided for viewing the full RFP or related documents?
      Format: Full URL – or "Not mentioned"
      Response:

      Authorized Communication Policy
      Description: What are the official communication rules vendors must follow? Include any restrictions (e.g., "no contact with other staff") and contact policies.
      Format: Policy summary or direct quote from solicitation
      Response:
    `,`
      Location/Service Area
      Category Overview: Details about where the work will be performed and the geographic area the contract covers.
      This section may specify a primary service location, required on-site presence, or regional delivery zones.
      It may also include eligibility restrictions based on vendor location, travel requirements, or distance limits for service delivery.
      Understanding the service area is essential for determining your team's ability to perform and comply.

      Prompts: 
      Delivery/Service Location
      Description: What is the general geographic area where the services must be performed or delivered? This may be listed as a city, state, region, or agency location.
      Format: City and state, or multi-region area (e.g., "Atlanta, GA" or "Northern California Region")
      Response:

      Exact Service Address or Region
      Description: What is the exact address, facility name, or defined geographic region where the service must occur? If multiple sites are listed, include all.
      Format: Full mailing address(es), region name, or clearly defined service area (e.g., "123 Main Street, Phoenix, AZ" or "Statewide – Indiana")
      Response:

      Service Location Details
      Description: Are there any special instructions or specifics about the service location(s)? Include number of sites, split regions, or whether vendors must travel between multiple areas.
      Format: Summary text (e.g., "3 locations across Marion County" or "Multiple school campuses in District 5")
      Response:

      Remote vs. In-Person Service Requirements
      Description: What is the required mode of service delivery as stated in the solicitation? Choose from: Remote, In-Person, Hybrid, or Not Specified.
      Format: Exact label ("Remote," "In-Person," "Hybrid," or "Not Specified")
      Response:

    `,`
    Important Dates and Timeline
    Category Overview: A consolidated list of all critical dates tied to the solicitation. This section includes the RFP release date, 
    deadline for submitting questions, site visit dates (if applicable), proposal due date, and estimated award or start date.
    These milestones determine the pacing of the proposal effort and must be tracked closely to avoid disqualification.

    Prompts:
    Solicitation Closing Date
    Description: What is the final deadline date for vendors to submit proposals? Use only the date explicitly listed in the solicitation.
    Format: MM/DD/YYYY
    Response:

    Contract Start Date
    Description: What is the anticipated or scheduled start date of the work or service contract, as stated by the agency?
    Format: MM/DD/YYYY
    Response:

    Contract End Date
    Description: What is the final date the contract concludes, including any base and option years if stated in full?
    Format: MM/DD/YYYY
    Response:

    Award Decision Date
    Description: What is the expected or announced date the agency will select or notify the winning vendor?
    Format: MM/DD/YYYY
    Response:

    Initial Contract Length
    Description: What is the length of the initial contract period only, excluding option or renewal years?
    Format: Number (months)
    Response:

    Contract Timeline
    Description: What is the entire duration of the contract, including base and all option periods? Pull only if all years are specified in a single clause or statement.
    Format: Text (e.g., "3 years with two 1-year options")
    Response:

    Vendor Question Deadline
    Description: What is the first or primary deadline for vendors to submit questions? If more than one, note that in the next field.
    Format: MM/DD/YYYY
    Response:

    Agency Response Date to Questions
    Description: When is the agency scheduled to publish responses to the initial round of vendor questions?
    Format: MM/DD/YYYY
    Response:

    Final Vendor Questions Deadline
    Description: Is there a second or final opportunity for submitting vendor questions? If so, provide that final date.
    Format: MM/DD/YYYY
    Response:

    Agency Response Deadline
    Description: What is the latest possible date by which the agency will respond to vendor questions?
    Format: MM/DD/YYYY
    Response:

    Proposal Submission Deadline
    Description: What is the exact final submission deadline, including time of day (if listed)?
    Format: MM/DD/YYYY and time (e.g., "06/15/2025 at 3:00 PM EST")
    Response:

    Evaluation & Award Timeline
    Description: What is the estimated timeframe the agency gives for reviewing proposals and making an award?
    Format: Text (e.g., "within 30 days after proposal submission")
    Response:

    Estimated Award Timeline
    Description: When does the agency estimate the award decision will be made — specific date, quarter, or general milestone?
    Format: Text (e.g., "Q3 2025" or "After Board Approval in July")
    Response:
    `,`
    Submission Instructions / Technical Formatting Rules
    Category Overview: Detailed instructions on proposal format and content. This often covers how to organize the proposal (section outlines, 
    page limits), what forms to use, how to submit questions, and logistical rules (e.g. electronic vs. hard copy submission, font size, number 
    of copies) . It may also include instructions on optional tasks like site visits or briefings.

    Prompts
    Submission Method
    Description: What is the primary or preferred method the agency specifies for submitting the full proposal? Only pull the method labeled as "required," "preferred," or "must."
    Format: Email, portal, or physical mail
    Response:

    Accepted Submission Methods
    Description: What all methods does the solicitation state are acceptable for submission (even if only one is required)?
    Format: Comma-separated (e.g., Email, Portal, Mail)
    Response:

    Accepted File Types
    Description: What file formats are allowed or required for submission (PDF, Word, Excel, etc.)? Pull all types listed.
    Format: Comma-separated extensions (e.g., .pdf, .docx)
    Response:

    Number of Copies Required
    Description: How many physical or digital copies must be submitted, if specified?
    Format: Numeric
    Response:

    Page Limits & Formatting Rules
    Description: Are there page count limits or formatting instructions (font size, spacing, margin rules)? List all formatting constraints explicitly stated.
    Format: Text description (e.g., "20-page limit, 12 pt font, 1-inch margins")
    Response:

    Multiple Proposals Required
    Description: Does the RFP require more than one version of the proposal (e.g., technical + pricing, separate volumes)?
    Format: Yes/No
    Response:

    Proposal Categories or Titles
    Description: What headings, volume titles, or labels must be used when organizing the proposal sections or attachments?
    Format: Text (e.g., "Volume I: Technical Proposal, Volume II: Cost Proposal")
    Response:

    Required Proposal Sections
    Description: What specific sections must be included in the proposal submission? Look for labeled proposal structures or required content outlines.
    Format: List or paragraph format
    Response:

    Other Documentation Required
    Description: What additional documents or exhibits must be submitted with the proposal? (e.g., references, org chart, financials)
    Format: List or descriptive text
    Response:

    Forms Required
    Description: What are the specific form titles or numbers required for submission? Include any named attachments or appendices marked as forms.
    Format: List of form titles or form numbers
    Response:

    Required Pages to Complete
    Description: What exact pages within the RFP must the vendor fill out and submit? Only include if the page number is explicitly stated.
    Format: Page numbers or RFP references
    Response:

    Required Pricing Format
    Description: What is the mandatory pricing format (e.g., Excel attachment, pricing table)? Only include what's explicitly stated.
    Format: File type or reference (e.g., Pricing Table, Excel Template, Attachment A)
    Response:

    Page Numbers of Required Forms
    Description: On which pages of the solicitation can the required forms be found?
    Format: Numeric page or page range
    Response:

    Instructions for Completing Forms
    Description: What steps or instructions are provided on how to fill out required forms?
    Format: Step-by-step instructions or summary
    Response:

    Certifications Required
    Description: What certifications or compliance affirmations must be submitted (e.g., W9, 8(a), SDVOSB)?
    Format: List (e.g., W9, WOSB, 8(a))
    Response:

    Required Compliance Forms
    Description: What compliance-related forms are required (e.g., conflict of interest, lobbying disclosures, Affirmative Action)?
    Format: List or references
    Response:
    `,`
    Evaluation Criteria
    Category Overview: The evaluation factors, subfactors, and their relative importance used to score proposals . This section tells vendors 
    what the agency cares about most (e.g. technical approach, past performance, cost) and how proposals will be "graded" or scored. It is 
    critical for vendors to understand how to win by aligning with these criteria.

    Prompts:
    LPTA or Best Value Selection
    Description: What is the evaluation method stated in the solicitation — is it "Lowest Price Technically Acceptable (LPTA)," "Best Value," or another approach?
    Format: Use the exact term from the solicitation (e.g., "LPTA", "Best Value", "Tradeoff")
    Response:

    Evaluation Factors and Subfactors
    Description: What are the specific categories, subfactors, or proposal sections that will be scored? Pull directly from any evaluation criteria matrix, table, or list.
    Format: List or table
    Response:

    Weighting or Scoring Methodology
    Description: How is each factor or subfactor scored or weighted (by points, percentages, or relative value)? Include exact values if listed.
    Format: Points, percentages, or descriptive weighting
    Response:

    Scoring Scale Used
    Description: What numerical or descriptive scale will evaluators use when scoring responses (e.g., 1–5, 1–100, adjectival ratings)?
    Format: Numeric (e.g., 1–5) or descriptive scale
    Response:

    Relative Importance of Criteria
    Description: Does the RFP describe which factors are most or least important? If yes, list them in rank order or as stated in narrative.
    Format: Ranked list or narrative explanation
    Response:

    Basis of Award
    Description: What is the stated basis for awarding the contract? Use only the phrase provided in the document (e.g., "Best Value", "LPTA").
    Format: "Best Value", "LPTA", or "Tradeoff"
    Response:

    Minimum Qualifying Thresholds
    Description: Are there any mandatory requirements vendors must meet to avoid disqualification (e.g., pass/fail criteria, certifications)?
    Format: Threshold description or requirement
    Response:

    Panel Composition or Review Authority
    Description: Who is responsible for scoring and award decisions? Include position titles, departments, or mention of review committees.
    Format: Review panel type or position titles
    Response:
    `,`
    Proposal Types & Volume Structure
    Category Overview: An outline of the proposal packaging and content structure required by the agency. This section defines how many volumes 
    are required (e.g., Technical, Cost, Past Performance), the contents of each volume, and whether they must be submitted separately. It may 
    include naming conventions, page limits, and sealing instructions — all of which impact compliance. This section captures and displays the 
    types of proposal the agency is requesting for the complete response.

    Prompt:
    Project Title or Project Purpose
    Description: What is the official project name or clearly stated objective of the solicitation, based on the title, scope of work, or background section?
    Format: Comprehensive summary using full title and key purpose language
    Response:

    Proposal Types Required
    Description: What distinct volumes or types of proposals are required (e.g., Technical Proposal, Cost Proposal, Past Performance)? Extract only explicitly named categories.
    Format: List of proposal categories
    Response:

    Proposal Theme Detected
    Description: Based on keywords and context, what is the industry category or topic focus (e.g., IT services, medical equipment, consulting) of this solicitation?
    Format: Industry or focus area label
    Response:

    Proposal Categories or Titles per Proposal
    Description: What official section headers or labels must be used in the submitted proposal documents (e.g., "Section 1: Technical Approach")?
    Format: Exact titles or labels as listed in the RFP
    Response:

    Required Pricing Format for Cost Proposal
    Description: What specific format, table, or template must be used to submit pricing (e.g., Excel template, Attachment A, Pricing Matrix)?
    Format: Table, spreadsheet, or file name
    Response:

    Required Proposal Sections per Proposal
    Description: What specific sections or components must be included within each proposal volume (e.g., Executive Summary, Work Plan, Staffing Plan)?
    Format: List or paragraph
    Response:

    Number of Proposals Required
    Description: How many separately bound or labeled proposal volumes are required? Include names if specified.
    Format: Numeric value or list of named volumes
    Response:

    Page Limits per Proposal
    Description: What are the maximum page limits for each required proposal volume or section?
    Format: Numeric value or volume-specific list
    Response:

    Volume Breakdown
    Description: What are the defined parts or categories that make up the full proposal submission (e.g., Technical Volume, Price Volume, Past Performance)?
    Format: Text or bullet list
    Response:

    Submission Order or Binding Requirements per Proposal
    Description: Are there specific instructions for the order, binding, or physical packaging of each proposal volume?
    Format: Instructional text
    Response:

    Instructions for Separately Sealed Cost Proposals
    Description: If the cost proposal must be sealed separately, what are the exact instructions or labeling rules?
    Format: Text instruction or packaging directive
    Response:

    Scoring Independence of Volumes per Proposal
    Description: Will each volume be evaluated independently or scored as a combined package? Use exact phrasing if provided.
    Format: Yes/No or brief explanation
    Response:

    Naming Conventions & File Labels per Proposal
    Description: What are the required document names, file labels, or naming rules for digital or printed submissions?
    Format: File naming rule or structure
    Response:
    `,`
    Required Business Forms to Complete

    Category Overview: A checklist of mandatory forms that must be completed and submitted with the proposal. These may include federal 
    forms (e.g., SF-1449, 424), agency-specific templates, cost worksheets, conflict of interest disclosures, or diversity statements.
    This section ensures the bidder includes all required documentation for a compliant submission.

    Prompts: 
    Instructions for Completing Forms
    Description: What exact steps, formatting rules, or completion instructions are provided to help vendors fill out required forms correctly (e.g., ink color, signature placement, electronic vs. handwritten)?
    Format: Step-by-step instructions or a detailed summary of form completion guidance
    Response:

    Required Business Forms
    Description: What standard external business documents must be included in the proposal submission (e.g., W-9, SAM registration, DUNS or UEI confirmation)?
    Format: List of required forms or certificates
    Response:

    Forms from Solicitation That Must Be Completed
    Description: Which embedded or attached forms within the solicitation itself must be completed and submitted? Include form names, numbers, or page numbers if listed.
    Format: Form titles, form numbers, or page references
    Response:
    `,`
    Scope of Work / Deliverables,
    Category Overview: A detailed description of the goods or services required. This "heart" of the RFP explains what the agency wants 
    the vendor to provide (deliverables, tasks, technical requirements). (Sometimes broken into subsections, appendices, or stand-alone 
    SOW/PWS documents.) This section typically contains the agency's core requirements and is frequently the longest.

    Prompts:
    Scope of Work
    Description: What are the full, detailed responsibilities, tasks, and required services the vendor is expected to perform as defined in the solicitation's scope section?
    Format: Full detailed scope section or excerpt (verbatim if possible)
    Response:

    Key Objectives & Deliverables
    Description: What are the main goals and essential deliverables the vendor must achieve under this contract? Include project milestones, outcomes, or final products.
    Format: Bullet list or descriptive paragraph
    Response:

    Deliverables & Performance Standards
    Description: For each deliverable or project phase, what performance criteria, deadlines, or quality expectations are outlined in the solicitation?
    Format: Timeframes, quality metrics, or completion thresholds
    Response:

    Key Performance Indicators (KPIs)
    Description: What specific KPIs or success metrics will the agency track to evaluate contract performance and ensure objectives are met?
    Format: Structured list or summary paragraph with indicators
    Response:

    Expected Service Levels
    Description: What minimum service levels or standards (e.g., response time, uptime, resolution time) must the vendor maintain throughout the contract?
    Format: Quantifiable targets or descriptive service benchmarks
    Response:

    Non-Compliance Penalties
    Description: What penalties, fines, or corrective measures are imposed if the vendor fails to meet deliverables or service levels?
    Format: Description of penalties (monetary or operational)
    Response:

    Maintenance & Support Obligations
    Description: What ongoing support, maintenance, updates, or warranty services must the vendor provide after initial delivery or project completion?
    Format: Scope, duration, and expected service levels
    Response:
    `,`
    List of Solicitation Attachments, Forms to Review and Complete
    Category Overview: An inventory of all supplemental documents provided with the RFP, such as technical specifications, 
    maps, drawings, pricing templates, or sample contracts. This section ensures vendors review every relevant file, even 
    those not directly embedded in the main RFP document.

    Prompts: 
    Additional Important Details
    Description: What special instructions, notes, disclaimers, or contextual guidance should vendors be aware of when preparing or submitting their proposals?
    Format: Freeform text or summary paragraph
    Response:

    Additional Submission Requirements
    Description: What extra items or non-standard documents (e.g., CD copies, executive summaries, sample work) must be submitted with the proposal?
    Format: Bullet list or paragraph
    Response:

    Other Solicitation Details
    Description: What miscellaneous information or unique instructions from the solicitation do not fit into any standard category but are important to include?
    Format: Descriptive summary
    Response:

    Other Documentation Required
    Description: What additional attachments, exhibits, or supporting materials must vendors submit with their proposal?
    Format: List or descriptive paragraph
    Response:

    Forms Required to Sign or Review
    Description: Which forms from the solicitation must be signed, acknowledged, or reviewed as part of a complete submission?
    Format: List of form names, numbers, or titles
    Response:

    Required Pages to Fill In
    Description: What pages from the RFP must be completed and returned by the vendor (e.g., signature pages, pricing tables, certifications)?
    Format: Page numbers or section references
    Response:
    `,`
    Past Performance & References,
    Category Overview: Specifies what prior project experience or client references must be provided. This may include 
    similar contract values, scope, or agency types, along with contact details for each reference. Some solicitations 
    require detailed writeups, CPARS reports, or minimum experience thresholds.

    Prompt:
    Number of Projects Required
    Description: How many completed projects or past contracts must the vendor submit to demonstrate relevant experience?
    Format: Numeric requirement (e.g., "3", "5")
    Response:

    Age of Past Projects
    Description: What is the maximum age of past performance examples for them to be accepted?
    Format: Range in years (e.g., "Within the past 3 years")
    Response:

    CPARS or Performance Reviews
    Description: Are CPARS evaluations, performance reviews, or formal scorecards required as part of the past performance submission?
    Format: List of attachments, excerpts, or summary ratings
    Response:

    Reference Contacts
    Description: What reference information must be included for each past project or client (e.g., name, title, organization, email, phone)?
    Format: Contact name, title, company, email, and phone (if applicable)
    Response:
    `,`
    Attachments & Exhibits Included in the Solicitation
    Category Overview: A list of appendices or attachments, often including detailed technical specifications, drawings, 
    data dictionaries, financial forms, or existing work products needed to respond to the SOW. These provide supporting 
    detail (e.g. sample forms or spreadsheets) that vendors use in their proposals.

    Prompts:
    List of Included PDFs, Spreadsheets, Forms
    Description: What supporting documents are included with the solicitation that vendors must review and potentially use when preparing their proposals? This includes attachments such as budgets, templates, compliance forms, checklists, exhibits, appendices, and supplemental PDFs or spreadsheets.
    Format: File names or attachment titles (e.g., "Attachment A – Budget Template.xlsx", "Appendix B – Site Maps.pdf")
    Response:
    `,`
    Packaging and Labeling Instructions
    Category Overview: Instructions on how to package or label deliverables and how the government will inspect and accept 
    them. These sections set requirements for shipment, testing, quality standards, and acceptance criteria, and can affect 
    project costs and planning.

    Prompts:
    Required Labeling Format
    Description: What information must appear on packaging labels for deliverables?
    Format: Specific data points (e.g., contract number, delivery order)
    Response:

    Exterior Package Markings
    Description: What markings must be visible on the outside of packages?
    Format: Standard text or warning labels
    Response:

    Barcoding or RFID Tagging Requirements
    Description: Are barcodes or RFID tags required for inventory or tracking?
    Format: Type of tag and placement instructions
    Response:

    Internal Packaging Instructions
    Description: How should items be packaged inside the container?
    Format: Material types and protective layout
    Response:

    Number of Copies and Distribution Instructions
    Description: How many copies are required and where should they be sent?
    Format: Quantity per location
    Response:

    Address and Point of Delivery
    Description: What is the exact delivery destination for contract deliverables?
    Format: Full address and contact person, if listed
    Response:

    Environmental/Sustainability Packaging Standards
    Description: Are there any required sustainability guidelines for packaging materials?
    Format: Required certifications or prohibited materials
    Response:
    `
  ]

  return {
    summary,
    rule,
    categories
  }
}