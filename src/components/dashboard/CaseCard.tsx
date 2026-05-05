import React from 'react';

import { CaseStatus } from '@/types';

interface CaseCardProps {
  title: string;
  description: string;
  status: CaseStatus;
  date: string;
}

const CaseCard: React.FC<CaseCardProps> = ({ title, description, status, date }) => {
  const statusColors: Record<CaseStatus, string> = {
    active: 'bg-primary-100 text-primary-700',
    completed: 'bg-green-100 text-green-700',
    archived: 'bg-neutral-100 text-neutral-600',
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-xl p-5 hover:border-primary-300 transition-colors cursor-pointer shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-neutral-900 truncate">{title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>
      <p className="text-sm text-neutral-600 line-clamp-2 mb-4">{description}</p>
      <div className="text-xs text-neutral-400 font-medium">{date}</div>
    </div>
  );
};

export default CaseCard;
