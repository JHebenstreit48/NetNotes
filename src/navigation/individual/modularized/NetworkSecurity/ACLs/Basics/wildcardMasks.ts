import type { Subpage } from '@/types/navigation';

const WildcardMasks: Subpage = {
  name: 'Wildcard Masks',
  subpages: [
    {
      name: 'Fundamentals',
      path: '/acls/basics/wildcards/fundamentals',
    },
    {
      name: 'Wildcard vs Subnet Mask',
      path: '/acls/basics/wildcards/vs-subnet-mask',
    },
    {
      name: 'Calculation',
      path: '/acls/basics/wildcards/calculation',
    },
  ],
};

export default WildcardMasks;
