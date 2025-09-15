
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

export const costProposalQuestions: Question[] = [
  {
    id: 'abstract',
    title: '🔹 Executive Summary of Pricing Proposal',
    description: 'In 2–4 sentences, summarize this pricing proposal. What is the scope of the project, why does it matter, and what is your company\'s role in delivering value?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'scope_of_work_cost_aligned',
    title: '🔹 Scope of Work and Cost Allocation',
    description: 'What services will you provide under this proposal? List major deliverables and what is included in each. What resources or support will your team need?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'timeline',
    title: '🔹 Project Phases and Timeline',
    description: 'What are the key project phases or milestones? When will each phase be completed, and how long will they take?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'labor_categories_hourly_rates',
    title: '🔹 Labor Rates and Estimated Hours',
    description: 'List labor categories or roles, their hourly rates, and estimated hours for each.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'direct_costs',
    title: '🔹 Direct Costs and Expenses',
    description: 'List direct costs such as labor, travel, materials, and equipment. Include quantity, rate, and total per item.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'indirect_costs_overhead',
    title: '🔹 Indirect Costs and Overhead Allocation',
    description: 'List any indirect costs (e.g., admin, rent) applied to this project. What percentage is used for overhead or G&A?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'profit_margins',
    title: '🔹 Proposed Profit Margins',
    description: 'What profit margin are you applying? Is it flat or calculated per cost area?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'total_pricing',
    title: '🔹 Total Project Cost Breakdown',
    description: 'What is the total proposed cost — including direct, indirect, and profit? Should this be presented as a single number or broken down?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'cost_breakdown_by_phase',
    title: '🔹 Phase-wise Cost Breakdown',
    description: 'List each project phase and its associated cost. Ex: Discovery – $5,000; Implementation – $12,000',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'optional_alternate_pricing',
    title: '🔹 Optional Pricing Scenarios and Alternatives',
    description: 'Do you want to include pricing options (e.g., with/without services, tiered packages)? List each scenario and price.',
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'budget_justification',
    title: '🔹 Detailed Budget and Cost Justification',
    description: 'Break down your total budget by cost category (e.g., personnel, travel). Explain why each cost is necessary and how it was calculated.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'pricing_narrative_assumptions',
    title: '🔹 Pricing Assumptions and Narrative',
    description: 'List any pricing assumptions used (e.g., inflation, fixed rates, discounts).',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'terms_conditions',
    title: '🔹 Payment Terms and Conditions',
    description: 'What are your proposed payment terms and schedule? Include billing triggers, modification terms, and cancellation policy.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'total_estimated_amount',
    title: '🔹 Total Estimated Cost or Not-to-Exceed Amount',
    description: 'What is your total estimated cost? Would you like to state a not-to-exceed value?',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'line_item_budget',
    title: '🔹 Itemized Budget Breakdown',
    description: 'Provide an itemized budget list with description, quantity, unit cost, and total per item.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'appendices',
    title: '🔹 Supporting Documents and Appendices',
    description: 'List any supporting documents (quotes, spreadsheets, letters, etc.) Indicate which section they support.',
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'contact_information',
    title: '🔹 Primary Contact Information',
    description: 'List the main contact for this cost proposal: • Full name • Title • Email • Phone • Website • Mailing address (if applicable)',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  }
];
