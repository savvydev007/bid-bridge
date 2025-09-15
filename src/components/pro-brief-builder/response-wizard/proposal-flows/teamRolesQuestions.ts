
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

export const teamRolesQuestions: Question[] = [
  {
    id: 'organizational_structure',
    title: '🔹 Project Team Structure and Reporting',
    description: 'How is your team structured for this contract? Describe reporting lines, internal roles, and any key functional groups. (Attach or describe an org chart if applicable.)',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'key_personnel_profiles',
    title: '🔹 Team Member Profiles and Qualifications',
    description: 'a. Name, Title, Role, and LinkedIn • Name: • Title: • Role on this Project: • LinkedIn Profile (Optional): b. Summary of Experience - How many years of relevant experience do they have? In what areas? c. Certifications / Licenses - List any credentials or licenses (include dates/IDs if needed). d. Education - List degrees, schools, graduation years, or training. e. Relevant Projects / Experience - List 2–3 relevant projects they\'ve contributed to: • Project 1: • Project 2: • Project 3 (optional): f. Availability for This Project - Estimated weekly hours or % of time committed. g. Why This Team Member Matters - How does this person help reduce risk, drive success, or add unique value? ✅ Repeat this block for each team member or key subcontractor.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'project_manager_role',
    title: '🔹 Project Manager and Responsibilities',
    description: 'Who is your designated Project Manager? Describe their experience with similar projects and how they will oversee execution, quality, and coordination.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'communication_plan',
    title: '🔹 Team Communication and Collaboration Plan',
    description: 'How will your team communicate with the agency? Include frequency of updates, meeting cadence, and preferred tools (e.g., email, Teams, Zoom). Mention how questions, issues, and escalations will be handled.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'subcontractor_plan',
    title: '🔹 Subcontractor Management Plan',
    description: 'Will you be using subcontractors? If yes: • List each subcontractor, their role, and reason for selection • Describe how you will manage their performance and communication',
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'reporting_procedures',
    title: '🔹 Reporting and Progress Tracking',
    description: 'What reports will you submit, and how often? Include formats, topics (e.g., progress, budget, risks), and who will receive each one.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'internal_oversight_governance',
    title: '🔹 Internal Project Oversight and Accountability',
    description: 'How will your company ensure accountability during the project? Describe internal reviews, escalation procedures, and who is ultimately responsible for project success.',
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  }
];
