import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { DocumentType, GeneratedDocument } from '@/types';
import { LEGAL_NOTICE } from './disclaimers';
import { generateId, formatDate } from './utils';

/**
 * Generate a PDF document from HTML content
 */
export async function generatePDFFromHTML(
  elementId: string,
  fileName: string
): Promise<Blob> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pageWidth - 20;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 10;

  pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  return pdf.output('blob');
}

/**
 * Generate a PDF document from text content
 */
export function generatePDFFromText(
  title: string,
  content: string,
  includeDisclaimer: boolean = true
): Blob {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  let yPosition = margin;

  // Title
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text(title, margin, yPosition);
  yPosition += 12;

  // Horizontal line
  pdf.setDrawColor(200, 200, 200);
  pdf.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 10;

  // Content
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');

  const lines = pdf.splitTextToSize(content, contentWidth);
  
  lines.forEach((line: string) => {
    if (yPosition > pdf.internal.pageSize.getHeight() - margin) {
      pdf.addPage();
      yPosition = margin;
    }
    pdf.text(line, margin, yPosition);
    yPosition += 6;
  });

  // Legal Disclaimer
  if (includeDisclaimer) {
    yPosition += 10;
    if (yPosition > pdf.internal.pageSize.getHeight() - 40) {
      pdf.addPage();
      yPosition = margin;
    }

    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'italic');
    pdf.setTextColor(128, 128, 128);

    const disclaimerLines = pdf.splitTextToSize(
      `IMPORTANT: ${LEGAL_NOTICE}`,
      contentWidth
    );

    disclaimerLines.forEach((line: string) => {
      pdf.text(line, margin, yPosition);
      yPosition += 4;
    });
  }

  return pdf.output('blob');
}

/**
 * Download a blob as a file
 */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Create a GeneratedDocument object
 */
export function createGeneratedDocument(
  caseId: string,
  type: DocumentType,
  title: string,
  content: string
): GeneratedDocument {
  return {
    id: generateId(),
    caseId,
    type,
    title,
    content,
    createdAt: new Date(),
  };
}

/**
 * Generate and download a document
 */
export async function generateAndDownloadDocument(
  elementId: string,
  fileName: string
): Promise<void> {
  const blob = await generatePDFFromHTML(elementId, fileName);
  downloadBlob(blob, fileName);
}

/**
 * Generate and download a text-based document
 */
export function generateAndDownloadTextDocument(
  title: string,
  content: string,
  fileName: string,
  includeDisclaimer: boolean = true
): void {
  const blob = generatePDFFromText(title, content, includeDisclaimer);
  downloadBlob(blob, fileName);
}
