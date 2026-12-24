import type { Subpage } from '@/types/navigation';

const Cellular: Subpage = {
  name: 'Cellular',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/mobile/basics/cellular/introduction',
    },
    {
      name: 'Coverage & Data Plans',
      path: '/networking/mobile/basics/cellular/coverage-and-data-plans',
    },
  ],
};

export default Cellular;
