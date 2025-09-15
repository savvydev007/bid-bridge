
import { Question } from './types';

const wizardPlaceholderText = `🛠️ How to Fill Out This Section  
Use this space to provide clear, compelling, and detailed input that can be used in your final proposal. You can enter content in paragraph, bullet points, or narrative format — whatever best represents your business.

You can also:

✅ Add bullet points for clarity  
✅ Upload supporting documents or visuals (e.g., charts, images, org charts)  
✅ Include graphs or statistics  
✅ Paste relevant links  
✅ Include estimated percentages, goals, or metrics

💡 Skip this question if it doesn't apply to your business or this specific opportunity.

Avoid copy-pasting generic or vague language — your responses should reflect your actual plans, capabilities, and values. You are building your proposal one section at a time — make it count!`;

export const executiveSummaryQuestions: Question[] = [
  {
    id: 'company_overview',
    title: '🔹 Company Background',
    description: 'What is your company\'s legal name, year of incorporation, and the state where it was formed? Include your NAICS code, UEI, and CAGE Code if applicable. Briefly describe what your company does and how you position your brand.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'summary_of_proposed_solution',
    title: '🔹 Overview of Proposed Solution',
    description: 'What are you proposing to deliver, in clear and simple terms? Explain how your services, products, or approach directly address the agency\'s specific challenges or objectives.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'alignment_with_agency_goals',
    title: '🔹 Alignment with Agency Mission',
    description: 'How does your proposed work support the agency\'s mission or strategic priorities? Have you worked with similar organizations before, and what outcomes can this agency expect from your involvement?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'core_competencies',
    title: '🔹 Key Capabilities',
    description: 'What services or solutions is your company best known for? List your core strengths and key areas of expertise across all contracts. Optionally, describe how these align with the agency\'s broader needs.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'key_differentiators',
    title: '🔹 Unique Value Proposition',
    description: 'What makes your proposed solution stand out from others responding to this opportunity? Mention any unique value, specialized capabilities, or proprietary approaches tailored to this engagement.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'company_differentiators',
    title: '🔹 Organizational Strengths',
    description: 'What sets your company apart from competitors in your field? Highlight any proven processes, innovative models, or certifications that strengthen your overall market position.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'past_performance_highlights',
    title: '🔹 Relevant Past Performance',
    description: 'Share one or two relevant projects you\'ve completed that reflect your ability to deliver on this type of work. Who was the client, what did you achieve, and how does it compare to this opportunity?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'general_past_performance',
    title: '🔹 General Experience and Success',
    description: 'Describe 1–3 contracts or projects your company has successfully completed overall. Who was the client, what was the scope, and what results were delivered?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'key_personnel',
    title: '🔹 Team Expertise',
    description: 'Who are the individuals responsible for managing and delivering this work? Include their names, titles, years of experience, and relevant areas of specialization.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'commitment_to_performance',
    title: '🔹 Commitment to Quality and Performance',
    description: 'How do you ensure on-time, on-budget, and high-quality delivery? Describe your systems, quality controls, or metrics for measuring success.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'certifications_and_accreditations',
    title: '🔹 Certifications and Qualifications',
    description: 'Does your business hold any formal certifications (e.g., WOSB, 8(a), HUBZone, SDVOSB, MBE/WBE)? List all relevant certifications and their registration or certificate numbers.',
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'additional_information',
    title: '🔹 Organizational Information and Values',
    description: 'Would you like to include your company\'s involvement in the community, DEI initiatives, sustainability practices, or ethics policies? Summarize anything that reflects your broader organizational values.',
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  }
];
