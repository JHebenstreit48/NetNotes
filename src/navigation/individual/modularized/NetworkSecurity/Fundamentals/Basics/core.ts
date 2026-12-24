import type { Subpage } from '@/types/navigation';

const Core: Subpage = {
  name: 'Core Concepts',
  subpages: [
    {
      name: 'CIA & Threat Modeling',
      path: '/fundamentals/basics/core/cia-threat-modeling',
    },
    {
      name: 'Least Privilege & Defense in Depth',
      path: '/fundamentals/basics/core/least-privilege-defense-in-depth',
    },
  ],
};

export default Core;
