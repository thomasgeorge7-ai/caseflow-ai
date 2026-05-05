'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import CaseCard from './CaseCard';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Plus, Clock, FileText, CheckCircle } from 'lucide-react';
import { useCases } from '@/hooks/useCases';

const DashboardContainer: React.FC = () => {
  const router = useRouter();
  const { cases, isLoading } = useCases();

  const activeCases = cases.filter(c => c.status === 'active');
  const completedCases = cases.filter(c => c.status === 'completed');
  
  const stats = [
    { label: 'Active Cases', value: activeCases.length, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Documents Created', value: cases.reduce((sum, c) => sum + (c.documents?.length || 0), 0), icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Resolved Cases', value: completedCases.length, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Welcome back</h1>
          <p className="text-neutral-500">Here's an overview of your active legal and financial situations.</p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => router.push('/chat')}
        >
          <Plus className="w-4 h-4" />
          New Case
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-none shadow-sm">
              <div className="flex items-center gap-4">
                <div className={`${stat.bg} p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    {isLoading ? '...' : stat.value}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mb-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-neutral-900">Recent Cases</h2>
          <Button variant="ghost" size="sm" className="text-primary-600" onClick={() => router.push('/chat')}>
            View all
          </Button>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <div className="h-4 bg-neutral-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-neutral-200 rounded w-1/2"></div>
              </Card>
            ))}
          </div>
        ) : cases.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cases.slice(0, 6).map((caseItem) => (
              <CaseCard
                key={caseItem.id}
                title={caseItem.title}
                description={caseItem.description}
                status={caseItem.status}
                date={new Date(caseItem.updatedAt).toLocaleDateString()}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <p className="text-neutral-500 mb-4">No cases yet. Start by describing your situation in the chat.</p>
            <Button onClick={() => router.push('/chat')}>Start Chat</Button>
          </Card>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-neutral-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card 
            title="Generate a Letter" 
            description="Create a professional demand or negotiation letter in minutes."
            footer={<Button variant="outline" className="w-full" onClick={() => router.push('/documents')}>Get Started</Button>}
          >
            <div className="flex items-center gap-4 text-neutral-600">
              <FileText className="w-8 h-8 text-primary-500" />
              <p className="text-sm">Choose from our library of lawyer-reviewed templates for common legal needs.</p>
            </div>
          </Card>
          <Card 
            title="Practice Negotiation" 
            description="Simulate a conversation with a bank or landlord before the real thing."
            footer={<Button variant="outline" className="w-full" onClick={() => router.push('/simulation')}>Start Simulation</Button>}
          >
            <div className="flex items-center gap-4 text-neutral-600">
              <CheckCircle className="w-8 h-8 text-primary-500" />
              <p className="text-sm">Get immediate feedback on your tone and strategy to improve your outcome.</p>
            </div>
          </Card>
        </div>
      </div>
      
      {/* Legal Disclaimer */}
      <div className="mt-12 p-6 bg-yellow-50 rounded-xl border border-yellow-200">
        <p className="text-sm text-yellow-800">
          <strong>⚠️ Disclaimer:</strong> CaseFlow AI provides educational guidance only. 
          This does not constitute legal advice. Consult a licensed attorney for legal decisions.
        </p>
      </div>
    </div>
  );
};

export default DashboardContainer;