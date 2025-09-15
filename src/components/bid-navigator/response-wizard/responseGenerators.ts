
import { FormResponsesType, DocumentData } from './types';

/**
 * Generates a response for the Company Introduction section
 * with a light, confident tone
 */
export const generateCompanyIntroResponse = (
  formResponses: FormResponsesType,
  documentData: DocumentData
): string => {
  return `We're ${formResponses['company-intro-Company Name'] || '[Company Name]'}, and we've been crushing it in this industry since ${formResponses['company-intro-Year Established'] || '[Year]'}! 💪 

Our passion is creating innovative solutions that make complex challenges look easy. With our dream team of industry pros, we've successfully delivered projects that are right in line with what you're looking for. 

Let's work together to make your ${documentData.title || 'project'} a smashing success! 🚀`;
};

/**
 * Generates a response for the Experience section based on document data
 * with confidence and clarity
 */
export const generateExperienceResponse = (documentData: DocumentData): string => {
  if (documentData.title) {
    return `Oh, projects like "${documentData.title}"? That's totally in our wheelhouse! 🎯 We've knocked out 15+ similar projects with flying colors, including:

- Setting up super-secure data systems for government agencies (they were impressed!)
- Building infrastructure solutions that grow when you do
- Seamlessly connecting old systems with shiny new tech

The best part? We delivered everything right on schedule and within budget while checking off all your must-haves. We don't just meet requirements—we exceed them! ✨`;
  } else {
    return `When it comes to this kind of work, we've been there, done that, and have the results to prove it! 🏆 Our team has successfully completed over 15 similar projects for both government agencies and private companies.

Every single time, we've delivered on schedule and within budget while exceeding expectations. Our experience isn't just about checking boxes—it's about creating solutions that truly work for you! ✨`;
  }
};

/**
 * Generates a response for the Technical Approach section
 * with clarity and enthusiasm
 */
export const generateApproachResponse = (documentData: DocumentData): string => {
  let response = `Here's our game plan to tackle all your requirements with style and precision! 🛠️\n\n`;
  
  if (documentData.requirements && documentData.requirements.length > 0) {
    // Use the first 3 requirements for readability
    documentData.requirements.slice(0, 3).forEach(req => {
      response += `- We'll solve "${req}" using battle-tested methods that we know work brilliantly\n`;
    });
  } else {
    response += `- We'll implement cutting-edge approaches that are the talk of the industry
- Our proven framework keeps every requirement on track from start to finish
- Quality control is baked into everything we do—no cutting corners here!
`;
  }
  
  response += `\nOur plan follows clear phases with major milestones you can count on. We'll keep you in the loop with regular updates, because we believe great communication makes for great projects! 🚀`;
  
  return response;
};

/**
 * Generates a response for the Project Team section
 * highlighting expertise with personality
 */
export const generateTeamResponse = (): string => {
  return `Meet your dream team! 🌟 We're bringing together the perfect mix of talent to make your project shine:

- Project Manager: 10+ years making projects like yours look easy
- Technical Lead: A genuine tech wizard with 8+ years of expertise
- Quality Assurance Lead: Our detail detective with 5+ years making sure everything's perfect

We've structured the team for lightning-fast communication and quick decisions. Everyone knows exactly what they're responsible for, so nothing falls through the cracks. We're not just colleagues—we're a well-oiled machine ready to deliver results! 💯`;
};

/**
 * Generates a response for the Pricing section
 * with confidence and transparency
 */
export const generatePricingResponse = (): string => {
  return `Let's talk numbers—no surprises, just straightforward value! 💎 Here's how our competitive pricing breaks down:

- Implementation: 40% (the heavy lifting)
- Testing & Quality Assurance: 20% (because quality matters)
- Training & Knowledge Transfer: 15% (so your team feels confident)
- Project Management: 15% (keeping everything on track)
- Ongoing Support: 10% (we're with you for the long haul)

We suggest payments that line up with project milestones—when we deliver, you pay. It's that simple! This keeps us both accountable and focused on success. You'll always know exactly what you're paying for and when. Fair deal? 🤝`;
};
