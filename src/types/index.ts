// Core types for CaseFlow AI

export type UserTier = 'free' | 'pro';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
  createdAt: Date;
  updatedAt: Date;
}

export interface Case {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: CaseCategory;
  status: CaseStatus;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
  breakdown?: CaseBreakdown;
  documents: GeneratedDocument[];
}

export type CaseCategory = 
  | 'debt_issues'
  | 'disputes'
  | 'landlord_tenant'
  | 'small_claims'
  | 'contract_questions'
  | 'financial_negotiations'
  | 'other';

export type CaseStatus = 'active' | 'archived' | 'completed';

export interface Message {
  id: string;
  caseId: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface CaseBreakdown {
  summary: string;
  keyIssues: string[];
  actionPlan: ActionStep[];
  considerations: string[];
  risks: string[];
  nextSteps: string[];
}

export interface ActionStep {
  step: number;
  title: string;
  description: string;
  estimatedTime?: string;
}

export interface GeneratedDocument {
  id: string;
  caseId: string;
  type: DocumentType;
  title: string;
  content: string;
  createdAt: Date;
  downloadUrl?: string;
}

export type DocumentType = 
  | 'demand_letter'
  | 'dispute_letter'
  | 'payment_negotiation'
  | 'basic_agreement'
  | 'custom';

export interface Scenario {
  id: string;
  type: ScenarioType;
  title: string;
  description: string;
  dialogues: DialogueEntry[];
  outcomes: ScenarioOutcome[];
}

export type ScenarioType = 
  | 'negotiation'
  | 'small_claims_court'
  | 'dispute_response';

export interface DialogueEntry {
  speaker: 'user' | 'opponent' | 'advisor';
  content: string;
  isUserAction?: boolean;
}

export interface ScenarioOutcome {
  title: string;
  description: string;
  probability: 'high' | 'medium' | 'low';
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  limits: {
    casesPerMonth?: number;
    documentsPerMonth?: number;
    simulations?: number;
  };
}