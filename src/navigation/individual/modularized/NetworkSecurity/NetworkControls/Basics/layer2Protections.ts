import type { Subpage } from '@/types/navigation';

const Layer2Protections: Subpage = {
  name: 'Layer 2 Protections',
  subpages: [
    {
      name: 'Port Security',
      path: '/net-controls/basics/l2/port-security',
    },
    {
      name: 'DHCP Snooping & DAI',
      path: '/net-controls/basics/l2/dhcp-snooping-dai',
    },
  ],
};

export default Layer2Protections;
