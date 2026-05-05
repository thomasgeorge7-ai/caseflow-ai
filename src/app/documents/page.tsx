'use client';

import React, { useState } from 'react';
import { DocumentPreview, DocumentForm, DocumentTypeSelector } from '@/components/documents/DocumentPreview';
import { generateDemandLetterContent, generateDisputeLetterContent, generatePaymentNegotiationContent, generateBasicAgreementContent } from '@/lib/document-templates';
import type { DocumentType } from '@/types';
import { useAppStore } from '@/store';

export default function DocumentsPage() {
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null);
  const [generatedContent, setGeneratedContent] = useState<{
    title: string;
    content: string;
  } | null>(null);
  const { currentCase, addDocument } = useAppStore();

  const handleTypeSelect = (type: DocumentType) => {
    setSelectedType(type);
    setGeneratedContent(null);
  };

  const handleGenerate = (data: {
    userName: string;
    userAddress: string;
    userEmail: string;
    recipientName: string;
    recipientAddress: string;
    caseDescription: string;
    referenceNumber?: string;
    additionalTerms?: string;
  }) => {
    if (!selectedType) return;

    let content = '';
    let title = '';

    switch (selectedType) {
      case 'demand_letter':
        content = generateDemandLetterContent({
          ...data,
          caseId: currentCase?.id || 'standalone',
        });
        title = 'Demand Letter';
        break;
      case 'dispute_letter':
        content = generateDisputeLetterContent({
          ...data,
          caseId: currentCase?.id || 'standalone',
        });
        title = 'Dispute Letter';
        break;
      case 'payment_negotiation':
        content = generatePaymentNegotiationContent({
          ...data,
          caseId: currentCase?.id || 'standalone',
        });
        title = 'Payment Negotiation Letter';
        break;
      case 'basic_agreement':
        content = generateBasicAgreementContent(
          {
            ...data,
            caseId: currentCase?.id || 'standalone',
          },
          data.additionalTerms || ''
        );
        title = 'Basic Agreement';
        break;
    }

    setGeneratedContent({ title, content });
  };

  const handleDocumentGenerated = (doc: any) => {
    if (currentCase) {
      addDocument(currentCase.id, doc);
    }
  };

  const handleBack = () => {
    setSelectedType(null);
    setGeneratedContent(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Document Generator</h1>
        <p className="text-neutral-500 mt-1">
          Create professional legal documents for your situation
        </p>
      </div>

      {/* Legal Disclaimer */}
      <div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4">
        <p className="text-sm text-yellow-800">
          <strong>⚠️ Important Disclaimer:</strong> Generated documents are templates and should be reviewed by a qualified attorney before use. 
          This platform does not provide legal advice. Documents are for educational and self-preparation purposes only.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl">
        {!selectedType && (
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-neutral-900">Select Document Type</h2>
            <DocumentTypeSelector selectedType={null} onSelect={handleTypeSelect} />
          </div>
        )}

        {selectedType && !generatedContent && (
          <div className="space-y-4">
            <button
              onClick={handleBack}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Back to document types
            </button>
            <DocumentForm documentType={selectedType} onGenerate={handleGenerate} />
          </div>
        )}

        {generatedContent && (
          <div className="space-y-4">
            <button
              onClick={handleBack}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              ← Create another document
            </button>
            <DocumentPreview
              title={generatedContent.title}
              content={generatedContent.content}
              documentType={selectedType!}
              caseId={currentCase?.id || 'standalone'}
              onDocumentGenerated={handleDocumentGenerated}
            />
          </div>
        )}
      </div>
    </div>
  );
}