import { CaseBreakdown, CaseCategory } from '@/types';

/**
 * Generates a title and category for a case based on the user's description.
 */
export async function analyzeSituation(situation: string): Promise<{ title: string; category: CaseCategory }> {
  // Mock implementation
  const lowerSituation = situation.toLowerCase();
  
  let category: CaseCategory = 'other';
  if (lowerSituation.includes('rent') || lowerSituation.includes('landlord') || lowerSituation.includes('tenant') || lowerSituation.includes('deposit')) {
    category = 'landlord_tenant';
  } else if (lowerSituation.includes('debt') || lowerSituation.includes('loan') || lowerSituation.includes('credit card') || lowerSituation.includes('payment')) {
    category = 'debt_issues';
  } else if (lowerSituation.includes('contract') || lowerSituation.includes('agreement')) {
    category = 'contract_questions';
  } else if (lowerSituation.includes('court') || lowerSituation.includes('sue') || lowerSituation.includes('claim')) {
    category = 'small_claims';
  }
  
  const title = situation.split(/[.!?\n]/)[0].slice(0, 60) || 'New Case';
  
  return { title, category };
}

/**
 * Generates a smart case breakdown using an LLM.
 * @param situation The user's description of the situation.
 * @returns A structured breakdown of the case.
 */
export async function generateCaseBreakdown(situation: string): Promise<CaseBreakdown> {
  // This is a mock implementation. 
  // In a real app, this would call an LLM API.
  
  // Artificial delay to simulate AI processing
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  return {
    summary: `You've described a situation involving: "${situation.slice(0, 100)}${situation.length > 100 ? '...' : ''}". This appears to be a common issue that can be addressed through structured communication and evidence gathering.`,
    keyIssues: [
      'Clear identification of the disputed amount or action.',
      'Establishment of a timeline for resolution.',
      'Verification of relevant terms and conditions or local laws.'
    ],
    actionPlan: [
      {
        step: 1,
        title: 'Document Everything',
        description: 'Organize all correspondence, receipts, and relevant contracts.',
        estimatedTime: '1 hour'
      },
      {
        step: 2,
        title: 'Review Legal/Contractual Basis',
        description: 'Identify the specific clauses or laws that support your position.',
        estimatedTime: '2 hours'
      },
      {
        step: 3,
        title: 'Draft a Formal Letter',
        description: 'Prepare a professional letter outlining your request and the basis for it.',
        estimatedTime: '1 day'
      }
    ],
    considerations: [
      'The response time of the other party may vary.',
      'Keeping a calm and professional tone is essential for negotiation.',
      'This guidance is educational and does not constitute legal advice.'
    ],
    risks: [
      'The other party may refuse to negotiate.',
      'There may be costs involved if the situation escalates.',
      'Statutory deadlines may apply to your ability to take further action.'
    ],
    nextSteps: [
      'Fill out the initial questionnaire to gather more details.',
      'Download our "Demand Letter" template from the documents section.',
      'Set a reminder to follow up in 10 business days.'
    ]
  };
}
