import { Metadata } from 'next';
import DashboardContainer from '@/components/dashboard/DashboardContainer';

export const metadata: Metadata = {
  title: 'Dashboard - CaseFlow AI',
  description: 'Manage your cases and track progress',
};

export default function DashboardPage() {
  return (
    <div className="h-full">
      <DashboardContainer />
    </div>
  );
}
