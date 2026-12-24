import type { Subpage } from '@/types/navigation';

const CellularPerformance: Subpage = {
  name: 'Cellular Performance',
  subpages: [
    {
      name: 'Congestion & Throttling',
      path: '/networking/mobile/advanced/cellular-performance/congestion-and-throttling',
    },
    {
      name: 'Handoffs (Concepts)',
      path: '/networking/mobile/advanced/cellular-performance/handoffs-concepts',
    },
  ],
};

export default CellularPerformance;
