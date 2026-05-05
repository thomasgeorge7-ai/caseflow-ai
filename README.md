# CaseFlow AI

A modern SaaS web application that helps everyday users understand and prepare for legal and financial situations through educational guidance, document generation, and structured step-by-step workflows.

## ⚠️ Legal Disclaimer

**This platform does not provide legal advice.** All content is for educational and informational purposes only. Always consult a licensed attorney for legal decisions.

## Features

### 🗣️ Chat Interface
Clean, conversational interface where users describe their situation in plain English. Supports categories including:
- Debt issues
- Disputes
- Landlord-tenant issues
- Small claims
- Contract questions
- Financial negotiations

### 📊 Smart Case Breakdown
After user input, the system generates:
- Situation summary
- Key issues identified
- Step-by-step action plan
- Important considerations and risks
- Suggested next steps

### 📄 Document Generator
Generate and download customizable PDF documents:
- Demand letters
- Dispute letters
- Payment negotiation letters
- Basic agreements

### 🎭 Scenario Simulation
Practice conversations and scenarios:
- Negotiating with companies
- Small claims court preparation
- Responding to disputes

### 📈 Dashboard
- Save and manage cases
- Edit previous inputs
- Download documents
- Track progress

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18, Tailwind CSS, Radix UI
- **State Management**: Zustand
- **PDF Generation**: jsPDF, html2canvas
- **Icons**: Lucide React
- **Language**: TypeScript
- **Database**: Turso (via team-db CLI)

## Project Structure

```
caseflow-ai/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx            # Home redirect
│   │   ├── globals.css         # Global styles
│   │   ├── chat/               # Chat interface
│   │   ├── dashboard/          # User dashboard
│   │   ├── documents/          # Document management
│   │   ├── simulation/         # Scenario simulation
│   │   └── api/                # API routes
│   ├── components/
│   │   ├── chat/               # Chat components
│   │   ├── dashboard/          # Dashboard components
│   │   ├── documents/          # Document components
│   │   ├── simulation/         # Simulation components
│   │   ├── ui/                 # Reusable UI components
│   │   └── layout/             # Layout components
│   ├── lib/                    # Utilities
│   │   ├── utils.ts            # Helper functions
│   │   ├── disclaimers.ts     # Legal disclaimers
│   │   ├── pdf-generator.ts   # PDF generation
│   │   └── document-templates.ts
│   ├── store/                  # Zustand store
│   ├── types/                  # TypeScript types
│   └── hooks/                  # Custom React hooks
├── public/                     # Static assets
├── .env.example              # Environment variables template
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd caseflow-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
# Application
NEXT_PUBLIC_APP_NAME="CaseFlow AI"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Database (Turso)
TURSO_DATABASE_URL=""
TURSO_AUTH_TOKEN=""
```

For production, set `NEXT_PUBLIC_APP_URL` to your production domain.

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_APP_URL` = your production URL
   - `TURSO_DATABASE_URL` = your Turso database URL
   - `TURSO_AUTH_TOKEN` = your Turso auth token
3. Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Docker

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["npm", "start"]
```

### Standalone Mode

The app is configured for standalone output in `next.config.js`. Build with `npm run build` and the output can be run with Node.js directly.

## Pricing Tiers

### Free Tier
- Limited guidance
- Max 3 active cases
- Basic educational resources

### Pro Tier ($19.99/month)
- Full document generation
- Unlimited case analysis
- Priority support
- Advanced scenario simulations
- Custom legal templates

## Legal Safety

This application includes visible disclaimers throughout:
- "This platform does not provide legal advice"
- "For educational and informational purposes only"
- "Consult a licensed attorney for legal decisions"
- All generated documents include legal disclaimers

## Development

```bash
# Lint
npm run lint

# Type check
npx tsc --noEmit

# Build
npm run build

# Start production
npm start
```

## Production Checklist

- [ ] Set `NEXT_PUBLIC_APP_URL` to production domain
- [ ] Configure Turso database credentials
- [ ] Enable HTTPS in production
- [ ] Review rate limiting for API endpoints
- [ ] Set up monitoring/analytics (optional)
- [ ] Review and update security headers if needed
- [ ] Test PDF generation in production
- [ ] Verify all legal disclaimers are visible

## License

Private - All rights reserved
