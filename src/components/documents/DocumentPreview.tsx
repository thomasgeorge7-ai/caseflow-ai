'use client';

import React, { useRef, useCallback } from 'react';
import { Button, Disclaimer } from '@/components/ui';
import { generateAndDownloadTextDocument, createGeneratedDocument } from '@/lib/pdf-generator';
import type { DocumentType } from '@/types';

interface DocumentPreviewProps {
  title: string;
  content: string;
  documentType: DocumentType;
  caseId: string;
  onDocumentGenerated?: (document: ReturnType<typeof createGeneratedDocument>) => void;
}

export function DocumentPreview({
  title,
  content,
  documentType,
  caseId,
  onDocumentGenerated,
}: DocumentPreviewProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleDownload = useCallback(() => {
    const fileName = `${title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.pdf`;
    generateAndDownloadTextDocument(title, content, fileName);

    if (onDocumentGenerated) {
      const doc = createGeneratedDocument(caseId, documentType, title, content);
      onDocumentGenerated(doc);
    }
  }, [title, content, documentType, caseId, onDocumentGenerated]);

  return (
    <div className="space-y-4">
      {/* Disclaimer */}
      <Disclaimer type="documents" />

      {/* Document Preview */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-100 bg-neutral-50">
          <h3 className="font-semibold text-neutral-900">{title}</h3>
          <p className="text-sm text-neutral-500 mt-1">
            Review your document before downloading
          </p>
        </div>

        {/* Content */}
        <div 
          ref={contentRef}
          id="document-preview-content"
          className="p-6 min-h-[400px] max-h-[600px] overflow-y-auto"
        >
          <div className="prose prose-sm max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-sm text-neutral-700 leading-relaxed">
              {content}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between">
          <p className="text-sm text-neutral-500">
            Document preview - Review before downloading
          </p>
          <Button onClick={handleDownload} variant="primary">
            Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
}

interface DocumentFormProps {
  documentType: DocumentType;
  onGenerate: (data: {
    userName: string;
    userAddress: string;
    userEmail: string;
    recipientName: string;
    recipientAddress: string;
    caseDescription: string;
    referenceNumber?: string;
    additionalTerms?: string;
  }) => void;
}

export function DocumentForm({ documentType, onGenerate }: DocumentFormProps) {
  const [formData, setFormData] = React.useState({
    userName: '',
    userAddress: '',
    userEmail: '',
    recipientName: '',
    recipientAddress: '',
    caseDescription: '',
    referenceNumber: '',
    additionalTerms: '',
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-white border border-neutral-200 rounded-xl p-6 space-y-4">
        <h3 className="font-semibold text-neutral-900">
          {documentType === 'demand_letter' && 'Create Demand Letter'}
          {documentType === 'dispute_letter' && 'Create Dispute Letter'}
          {documentType === 'payment_negotiation' && 'Create Payment Negotiation Letter'}
          {documentType === 'basic_agreement' && 'Create Basic Agreement'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Your Information */}
          <div className="space-y-4 md:col-span-2">
            <h4 className="text-sm font-medium text-neutral-700 border-b pb-2">Your Information</h4>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={formData.userName}
                onChange={(e) => handleChange('userName', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Your Address
              </label>
              <textarea
                value={formData.userAddress}
                onChange={(e) => handleChange('userAddress', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                rows={2}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Your Email
              </label>
              <input
                type="email"
                value={formData.userEmail}
                onChange={(e) => handleChange('userEmail', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>

          {/* Recipient Information */}
          <div className="space-y-4 md:col-span-2">
            <h4 className="text-sm font-medium text-neutral-700 border-b pb-2">Recipient Information</h4>
            
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Recipient Name / Company
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => handleChange('recipientName', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Recipient Address
              </label>
              <textarea
                value={formData.recipientAddress}
                onChange={(e) => handleChange('recipientAddress', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                rows={2}
                required
              />
            </div>
          </div>

          {/* Case Details */}
          <div className="space-y-4 md:col-span-2">
            <h4 className="text-sm font-medium text-neutral-700 border-b pb-2">Case Details</h4>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Reference Number (Optional)
              </label>
              <input
                type="text"
                value={formData.referenceNumber}
                onChange={(e) => handleChange('referenceNumber', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Invoice #12345"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Describe the Situation
              </label>
              <textarea
                value={formData.caseDescription}
                onChange={(e) => handleChange('caseDescription', e.target.value)}
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                rows={4}
                placeholder="Describe the details of your case..."
                required
              />
            </div>

            {documentType === 'basic_agreement' && (
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">
                  Agreement Terms
                </label>
                <textarea
                  value={formData.additionalTerms}
                  onChange={(e) => handleChange('additionalTerms', e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  rows={4}
                  placeholder="Specify the terms of your agreement..."
                  required
                />
              </div>
            )}
          </div>
        </div>

        <div className="pt-4">
          <Button type="submit" variant="primary" className="w-full md:w-auto">
            Generate Document
          </Button>
        </div>
      </div>
    </form>
  );
}

export function DocumentTypeSelector({
  selectedType,
  onSelect,
}: {
  selectedType: DocumentType | null;
  onSelect: (type: DocumentType) => void;
}) {
  const documentTypes: { type: DocumentType; label: string; description: string }[] = [
    {
      type: 'demand_letter',
      label: 'Demand Letter',
      description: 'Formal request for payment owed to you',
    },
    {
      type: 'dispute_letter',
      label: 'Dispute Letter',
      description: 'Challenge an incorrect or unfounded claim',
    },
    {
      type: 'payment_negotiation',
      label: 'Payment Negotiation',
      description: 'Propose a payment arrangement plan',
    },
    {
      type: 'basic_agreement',
      label: 'Basic Agreement',
      description: 'Document terms of a mutual agreement',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {documentTypes.map((doc) => (
        <button
          key={doc.type}
          onClick={() => onSelect(doc.type)}
          className={`p-4 text-left rounded-xl border-2 transition-colors ${
            selectedType === doc.type
              ? 'border-primary-500 bg-primary-50'
              : 'border-neutral-200 bg-white hover:border-neutral-300'
          }`}
        >
          <h4 className="font-medium text-neutral-900">{doc.label}</h4>
          <p className="text-sm text-neutral-500 mt-1">{doc.description}</p>
        </button>
      ))}
    </div>
  );
}