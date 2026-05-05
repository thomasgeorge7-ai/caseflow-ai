import { Metadata } from 'next';
import SimulationContainer from '@/components/simulation/SimulationContainer';

export const metadata: Metadata = {
  title: 'Simulation - CaseFlow AI',
  description: 'Practice legal and financial scenarios',
};

export default function SimulationPage() {
  return (
    <div className="h-full">
      <SimulationContainer />
    </div>
  );
}
