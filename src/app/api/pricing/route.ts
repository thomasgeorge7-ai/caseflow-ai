import { NextResponse } from 'next/server';

export async function GET() {
  const tiers = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      interval: 'month',
      features: [
        'Limited guidance',
        'Max 3 active cases',
        'Basic educational resources',
        'Community support'
      ],
      limits: {
        casesPerMonth: 3,
        documentsPerMonth: 1,
        simulations: 2
      }
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 19.99,
      interval: 'month',
      features: [
        'Full document generation',
        'Unlimited case analysis',
        'Priority support',
        'Advanced scenario simulations',
        'Custom legal templates'
      ],
      limits: {
        casesPerMonth: null, // Unlimited
        documentsPerMonth: null,
        simulations: null
      }
    }
  ];
  
  return NextResponse.json(tiers);
}
