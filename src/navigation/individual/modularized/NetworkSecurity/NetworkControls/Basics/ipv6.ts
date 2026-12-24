import type { Subpage } from '@/types/navigation';

const IPv6: Subpage = {
  name: 'IPv6 First-Hop',
  subpages: [
    {
      name: 'RA Guard',
      path: '/net-controls/basics/ipv6/ra-guard',
    },
    {
      name: 'ND Inspection',
      path: '/net-controls/basics/ipv6/nd-inspection',
    },
  ],
};

export default IPv6;
