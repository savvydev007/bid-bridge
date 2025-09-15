
import { Question } from './types';

const wizardPlaceholderText = `🛠️ How to Fill Out This Section  
Use this space to provide clear, compelling, and detailed input that can be used in your final proposal. You can enter content in paragraph, bullet points, or narrative format — whatever best represents your business.

You can also:

✅ Add bullet points for clarity  
✅ Upload supporting documents or visuals (e.g., charts, images, org charts)  
✅ Include graphs or statistics  
✅ Paste relevant links  
✅ Include estimated percentages, goals, or metrics

Avoid copy-pasting generic or vague language — your responses should reflect your actual plans, capabilities, and values. You are building your proposal one section at a time — make it count!`;

export const technicalProposalQuestions: Question[] = [
  {
    id: 'project_understanding',
    title: '🔹 Understanding of Agency Needs',
    description: `How do you interpret the agency's needs based on the solicitation? 

What problem are they trying to solve, and what specific outcomes are they seeking? 

Describe how your team understands the project's scope, constraints, and desired impact.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'scope_of_work',
    title: '🔹 Detailed Scope of Work',
    description: `What specific tasks, phases, or services will you deliver under this contract? 

Clearly outline what is included in your scope and note any exclusions or boundaries.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'technical_approach',
    title: '🔹 Project Execution Plan',
    description: `How will your team execute this project from start to finish? 

Detail the step-by-step methodology, frameworks, or strategies you'll use. 

Include any innovations, enhancements, or technical efficiencies your approach offers.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'tools_software_technologies',
    title: '🔹 Technology and Tools Utilized',
    description: `What tools, systems, or technologies will be used in your solution? 

Explain how they support performance, efficiency, quality control, or compliance.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'work_plan_timeline',
    title: '🔹 Project Phases and Timeline',
    description: `Break down the project into key phases or milestones. 

How long will each phase take, and how will progress be tracked or reported?`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'deliverables',
    title: '🔹 Key Deliverables',
    description: `List the key deliverables your team will provide throughout or at the end of the contract. 

Briefly describe each one, including any optional or value-added components.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'results_and_benefits',
    title: '🔹 Expected Outcomes and Benefits',
    description: `What measurable results or operational improvements should the agency expect? 

Explain how your work will create long-term value or solve critical problems.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'management_oversight_plan',
    title: '🔹 Project Management and Oversight',
    description: `How will the project be managed and controlled? Please address the following areas:\n\na. Organizational Structure\nHow will your team be structured for this project? Describe internal lines of responsibility.\n\nb. Project Manager Role & Experience\nWho is your designated project manager? Describe their background and oversight role.\n\nc. Communication Plan\nHow will your team engage with the agency? Include meeting cadence, tools used, and escalation paths.\n\nd. Subcontractor Plan (If Applicable)\nWill you use subcontractors? If yes, describe their roles, why they were chosen, and how performance will be managed.\n\ne. Reporting Procedures\nWhat reports will you submit (progress, budget, risk), and how often? Who will receive them?\n\nf. Internal Oversight & Governance\nHow will you ensure accountability? Describe any internal review boards or executive-level controls.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'team_and_roles',
    title: '🔹 Project Team and Responsibilities',
    description: `Who is assigned to this project, and what are their specific responsibilities?\n\nList each team member, their title, role on the project, and LinkedIn (if applicable), followed by:\n\n• Summary of Experience\n• Certifications / Licenses\n• Education\n• Relevant Projects\n• Availability\n• Why This Person Matters\n\nRepeat for each team member involved.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'transition_plan',
    title: '🔹 Transition and Onboarding Plan',
    description: `If a handoff from an incumbent is required, provide the following:\n\n1. Transition Timeline\nWhat is your proposed timeline for transition? Outline phases like planning, onboarding, go-live.\n\n2. Knowledge Transfer Plan\nHow will knowledge be transferred from the current team or agency?\n\n3. Staffing Ramp-Up Plan\nHow will you onboard your team? Will you retain any existing staff?\n\n4. Minimizing Disruption Strategy\nHow will you ensure continuity and address potential delays or disruptions?`,
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'risk_mitigation_strategy',
    title: '🔹 Risk Management and Mitigation Plan',
    description: `What are the most likely risks to project success? 

Explain your plan to identify, prevent, and respond to them, including any contingency measures.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'quality_assurance_compliance',
    title: '🔹 Quality Control and Compliance Strategy',
    description: `What processes do you use to ensure deliverables meet contract and regulatory requirements? 

Who oversees quality assurance, and how are issues resolved?`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'compliance_matrix',
    title: '🔹 Proposal Compliance Mapping',
    description: `How have you mapped your proposal to the solicitation's requirements? 

Describe your internal compliance process and how you track alignment across tasks and deliverables.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'past_performance_profiles',
    title: '🔹 Relevant Past Performance',
    description: `Provide 1–3 examples of projects similar to this RFP:

What is the title of the project, and which client or agency was involved?
(Please provide the project title and the name of the client or agency.)

Who can we contact for more information about this project?
(Please provide the name, email, and phone number of the client contact, if available.)

What was the contract value for this project?
(Include the contract type, e.g., fixed-price, T&M.)

What was the period of performance for this project?
(Please provide the start and end dates of the project.)

What services did your team deliver on this project?
(Provide a summary of the scope of work.)

What key outcomes or results were achieved?
(Include any relevant metrics or KPIs that highlight the success of the project.)

How is this project similar to the current RFP?
(Explain why this project is relevant in terms of scope, agency type, complexity, etc.)

Is there a public case study available for this project?
(If applicable, please provide the URL to the case study.)`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'compliance_proposal',
    title: '🔹 Administrative, Technical, and Contractual Compliance',
    description: `Confirm your administrative, technical, and contractual performance history.\n\n1. Prior Projects (Up to 5)\nFor each:\n• Title\n• Contract Value\n• Period of Performance\n• Client Type\n\n2. Client Contact Info\n• Name\n• Email\n• Phone\n\n3. Similarities to This RFP\nInclude any relevant lessons learned.\n\n5. Performance Ratings or Testimonials (Optional)\nSummarize any formal feedback or provide a link.`,
    type: 'richtext',
    required: true,
    placeholder: wizardPlaceholderText
  },
  {
    id: 'small_business_subcontracting_plan',
    title: '🔹 Small Business Subcontracting Strategy',
    description: `1. Participation Goals\n• Will you include small or disadvantaged businesses?\n• Estimated % subcontracted: ___%\n\n2. Strategy to Identify & Engage Subs\nHow will you source, evaluate, and retain qualified small business partners?\n\n3. Reporting & Monitoring Plan\nHow will you track participation? What tools or methods will you use?\n\n4. Prior Compliance Record\nHave you met goals before? If not, explain any corrective action.`,
    type: 'richtext',
    required: false,
    placeholder: wizardPlaceholderText
  }
];
