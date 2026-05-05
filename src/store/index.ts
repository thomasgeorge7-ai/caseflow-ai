import { create } from 'zustand';
import type { Case, Message, CaseBreakdown, GeneratedDocument, UserTier } from '@/types';

interface AppState {
  // User
  userTier: UserTier;
  setUserTier: (tier: UserTier) => void;
  
  // Current case
  currentCase: Case | null;
  setCurrentCase: (caseData: Case | null) => void;
  
  // Cases list
  cases: Case[];
  addCase: (caseData: Case) => void;
  updateCase: (id: string, updates: Partial<Case>) => void;
  removeCase: (id: string) => void;
  
  // Messages
  addMessage: (caseId: string, message: Message) => void;
  clearMessages: (caseId: string) => void;
  
  // Case breakdown
  setCaseBreakdown: (caseId: string, breakdown: CaseBreakdown) => void;
  
  // Documents
  addDocument: (caseId: string, document: GeneratedDocument) => void;
  removeDocument: (caseId: string, documentId: string) => void;
  
  // UI State
  isTyping: boolean;
  setIsTyping: (typing: boolean) => void;
  
  // Reset
  reset: () => void;
}

const initialState = {
  userTier: 'free' as UserTier,
  currentCase: null,
  cases: [],
  isTyping: false,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,
  
  setUserTier: (tier) => set({ userTier: tier }),
  
  setCurrentCase: (caseData) => set({ currentCase: caseData }),
  
  addCase: (caseData) => set((state) => ({
    cases: [...state.cases, caseData],
    currentCase: caseData,
  })),
  
  updateCase: (id, updates) => set((state) => ({
    cases: state.cases.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    currentCase: state.currentCase?.id === id 
      ? { ...state.currentCase, ...updates } 
      : state.currentCase,
  })),
  
  removeCase: (id) => set((state) => ({
    cases: state.cases.filter((c) => c.id !== id),
    currentCase: state.currentCase?.id === id ? null : state.currentCase,
  })),
  
  addMessage: (caseId, message) => set((state) => ({
    cases: state.cases.map((c) => 
      c.id === caseId 
        ? { ...c, messages: [...c.messages, message] }
        : c
    ),
    currentCase: state.currentCase?.id === caseId
      ? { ...state.currentCase, messages: [...state.currentCase.messages, message] }
      : state.currentCase,
  })),
  
  clearMessages: (caseId) => set((state) => ({
    cases: state.cases.map((c) => 
      c.id === caseId ? { ...c, messages: [] } : c
    ),
    currentCase: state.currentCase?.id === caseId
      ? { ...state.currentCase, messages: [] }
      : state.currentCase,
  })),
  
  setCaseBreakdown: (caseId, breakdown) => set((state) => ({
    cases: state.cases.map((c) => 
      c.id === caseId ? { ...c, breakdown } : c
    ),
    currentCase: state.currentCase?.id === caseId
      ? { ...state.currentCase, breakdown }
      : state.currentCase,
  })),
  
  addDocument: (caseId, document) => set((state) => ({
    cases: state.cases.map((c) => 
      c.id === caseId 
        ? { ...c, documents: [...c.documents, document] }
        : c
    ),
    currentCase: state.currentCase?.id === caseId
      ? { ...state.currentCase, documents: [...state.currentCase.documents, document] }
      : state.currentCase,
  })),
  
  removeDocument: (caseId, documentId) => set((state) => ({
    cases: state.cases.map((c) => 
      c.id === caseId 
        ? { ...c, documents: c.documents.filter((d) => d.id !== documentId) }
        : c
    ),
    currentCase: state.currentCase?.id === caseId
      ? { ...state.currentCase, documents: state.currentCase.documents.filter((d) => d.id !== documentId) }
      : state.currentCase,
  })),
  
  setIsTyping: (typing) => set({ isTyping: typing }),
  
  reset: () => set(initialState),
}));