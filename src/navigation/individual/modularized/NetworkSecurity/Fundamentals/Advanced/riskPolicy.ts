import type { Subpage } from '@/types/navigation';

const RiskPolicy: Subpage = {
  name: 'Risk & Policy',
  subpages: [
    {
      name: 'Risk Scoring & Appetite',
      path: '/fundamentals/advanced/risk-policy/risk-scoring-appetite',
    },
    {
      name: 'Policy Frameworks',
      path: '/fundamentals/advanced/risk-policy/policy-frameworks',
    },
  ],
};

export default RiskPolicy;
