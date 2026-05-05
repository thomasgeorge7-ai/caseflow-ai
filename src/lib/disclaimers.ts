// Legal disclaimer utilities

export const DISCLAIMERS = {
  main: 'This platform does not provide legal advice. All content is for educational and informational purposes only.',
  chat: 'The guidance provided here is educational and should not be considered a substitute for professional legal advice.',
  documents: 'Generated documents are templates and should be reviewed by a qualified attorney before use.',
  simulation: 'Simulation scenarios are for educational practice only and do not constitute legal counsel.',
} as const;

export const LEGAL_NOTICE = `
IMPORTANT LEGAL NOTICE
This platform provides educational and informational guidance only. 
It does not provide legal advice and is not a substitute for professional legal counsel.
All content should be used for self-preparation purposes only.
Consult a licensed attorney for legal decisions.
`.trim();

export function getDisclaimer(type: keyof typeof DISCLAIMERS): string {
  return DISCLAIMERS[type] || DISCLAIMERS.main;
}

export function isProFeature(feature: string, userTier: 'free' | 'pro'): boolean {
  const proFeatures = [
    'unlimited_cases',
    'unlimited_documents',
    'unlimited_simulations',
    'custom_documents',
    'priority_support',
  ];
  
  if (userTier === 'pro') return true;
  return proFeatures.includes(feature);
}

export function getLimitMessage(limitType: string): string {
  const messages: Record<string, string> = {
    casesPerMonth: 'You have reached your monthly case limit. Upgrade to Pro for unlimited cases.',
    documentsPerMonth: 'You have reached your document limit. Upgrade to Pro for unlimited documents.',
    simulations: 'You have reached your simulation limit. Upgrade to Pro for unlimited simulations.',
  };
  return messages[limitType] || 'You have reached a limit on this feature.';
}