// Utility helper functions

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d);
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

export function formatDateTime(date: Date | string): string {
  return `${formatDate(date)} at ${formatTime(date)}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    debt_issues: 'Debt Issues',
    disputes: 'Disputes',
    landlord_tenant: 'Landlord-Tenant',
    small_claims: 'Small Claims',
    contract_questions: 'Contract Questions',
    financial_negotiations: 'Financial Negotiations',
    other: 'Other',
  };
  return labels[category] || capitalizeFirst(category);
}

export function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    active: 'Active',
    archived: 'Archived',
    completed: 'Completed',
  };
  return labels[status] || capitalizeFirst(status);
}

export function documentTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    demand_letter: 'Demand Letter',
    dispute_letter: 'Dispute Letter',
    payment_negotiation: 'Payment Negotiation Letter',
    basic_agreement: 'Basic Agreement',
    custom: 'Custom Document',
  };
  return labels[type] || capitalizeFirst(type);
}

export function classNames(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}