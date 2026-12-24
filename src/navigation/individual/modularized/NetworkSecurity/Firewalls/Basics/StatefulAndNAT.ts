import type { Subpage } from '@/types/navigation';

const StatefulAndNAT: Subpage = {
  name: 'Stateful & NAT',
  subpages: [
    {
      name: 'NAT Fundamentals',
      path: '/network-security/firewalls/basics/nat-fundamentals',
    },
    {
      name: 'Stateful Inspection',
      path: '/network-security/firewalls/basics/stateful-inspection',
    },
  ],
};

export default StatefulAndNAT;
