'use client';

import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import SimulationInterface from './SimulationInterface';
import { Play, MessageSquare, Scale, Briefcase } from 'lucide-react';

const SimulationContainer: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<any>(null);

  const scenarios = [
    {
      id: 'debt-collector',
      title: 'Negotiating with a Debt Collector',
      description: 'Practice how to respond to common debt collection tactics and negotiate a settlement.',
      icon: Briefcase,
      difficulty: 'Medium',
      adversaryRole: 'Debt Collector (Apex Collections)',
      initialMessage: 'This is Apex Collections regarding your outstanding balance. We are prepared to take legal action if we do not receive a commitment today. How do you intend to resolve this?',
      context: 'You have a $1,200 debt from three years ago. You want to negotiate a 50% settlement but only if they agree to remove it from your credit report.'
    },
    {
      id: 'small-claims',
      title: 'Small Claims Court Hearing',
      description: 'Prepare for your court appearance by simulating the presentation of your case and answering judge questions.',
      icon: Scale,
      difficulty: 'Hard',
      adversaryRole: 'Honorable Judge Miller',
      initialMessage: 'Mr./Ms. User, I have reviewed your filing. Please state your claim and explain why you believe the defendant is liable for these damages.',
      context: 'You are suing a contractor for $2,500 for unfinished work on your kitchen. You have photos and the signed contract.'
    },
    {
      id: 'landlord',
      title: 'Landlord Negotiation',
      description: 'Discuss repair issues or lease terms with a simulated landlord to achieve a favorable outcome.',
      icon: MessageSquare,
      difficulty: 'Easy',
      adversaryRole: 'Property Manager (Mr. Henderson)',
      initialMessage: 'I received your email about the leak. We are very busy right now and that kind of maintenance is usually the tenant\'s responsibility if it\'s not an emergency. What makes you think we should pay for the repair?',
      context: 'The kitchen sink has been leaking for a week. The lease clearly states the landlord is responsible for plumbing. You want it fixed within 48 hours.'
    },
  ];

  if (selectedScenario) {
    return (
      <SimulationInterface 
        scenario={selectedScenario} 
        onBack={() => setSelectedScenario(null)} 
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">Scenario Simulation</h1>
        <p className="text-neutral-500">Practice conversations and prepare for real-world legal and financial situations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          return (
            <Card 
              key={scenario.title}
              title={scenario.title}
              description={scenario.description}
              footer={
                <Button 
                  className="w-full flex items-center gap-2"
                  onClick={() => setSelectedScenario(scenario)}
                >
                  <Play className="w-4 h-4" /> Start Simulation
                </Button>
              }
            >
              <div className="flex items-center justify-between mt-2">
                <div className="bg-primary-50 p-3 rounded-xl">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  scenario.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                  scenario.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-rose-100 text-rose-700'
                }`}>
                  {scenario.difficulty}
                </span>
              </div>
            </Card>
          );
        })}
      </div>
      
      <div className="mt-12 p-6 bg-primary-50 rounded-2xl border border-primary-100">
        <h3 className="text-lg font-semibold text-primary-900 mb-2">Why Practice?</h3>
        <p className="text-primary-800 text-sm leading-relaxed">
          Our simulation engine uses advanced AI to mimic real-world interactions. Practice helps you:
          <br /><br />
          • <strong>Reduce Anxiety:</strong> Familiarize yourself with the process before the actual event.
          <br />
          • <strong>Refine Your Strategy:</strong> Test different approaches and see which one yields the best results.
          <br />
          • <strong>Improve Communication:</strong> Learn to stay calm and focused on your key points.
        </p>
      </div>
    </div>
  );
};

export default SimulationContainer;
