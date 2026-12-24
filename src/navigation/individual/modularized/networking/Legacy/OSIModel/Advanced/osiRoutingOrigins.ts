import type { Subpage } from '@/types/navigation';

const OSIRoutingOrigins: Subpage = {
  name: 'OSI Routing (Origins)',
  subpages: [
    {
      name: 'ES-IS',
      path: '/networking/legacy/osi-model/advanced/osi-routing-origins/es-is',
    },
    {
      name: 'IS-IS (OSI)',
      path: '/networking/legacy/osi-model/advanced/osi-routing-origins/is-is-osi',
    },
  ],
};

export default OSIRoutingOrigins;
