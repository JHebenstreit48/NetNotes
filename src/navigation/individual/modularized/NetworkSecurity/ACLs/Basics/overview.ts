import type { Subpage } from '@/types/navigation';

const Overview: Subpage = {
  name: 'Overview',
  subpages: [
    {
      name: 'Fundamentals',
      path: '/acls/basics/overview/fundamentals',
    },
    {
      name: 'Processing & Rule Order',
      path: '/acls/basics/overview/processing',
    },
    {
      name: 'Named vs Numbered',
      path: '/acls/basics/overview/named-vs-numbered',
    },
  ],
};

export default Overview;
