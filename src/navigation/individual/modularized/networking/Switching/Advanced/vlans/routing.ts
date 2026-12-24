import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Inter-VLAN Routing',
      path: '/networking/switching/advanced/vlans/routing/inter-vlan-routing',
    },
    {
      name: 'Router-on-a-Stick (RoAS)',
      path: '/networking/switching/advanced/vlans/routing/router-on-a-stick',
    },
  ],
};

export default Routing;
