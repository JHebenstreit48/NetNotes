import type { Subpage } from '@/types/navigation';

const BestPractices: Subpage = {
  name: 'Best Practices',
  subpages: [
    {
      name: 'Accounting & Command Authorization',
      path: '/access/advanced/best-practices/accounting-authorization',
    },
    {
      name: 'HA & Fallback Strategies',
      path: '/access/advanced/best-practices/ha-fallback',
    },
  ],
};

export default BestPractices;
