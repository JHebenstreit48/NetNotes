import type { Subpage } from '@/types/navigation';

const HAAndScale: Subpage = {
  name: 'HA & Scale',
  subpages: [
    {
      name: 'Redundancy & Failover',
      path: '/networking/cloud/advanced/ha-and-scale/redundancy-and-failover',
    },
    {
      name: 'Regions & Latency',
      path: '/networking/cloud/advanced/ha-and-scale/regions-and-latency',
    },
  ],
};

export default HAAndScale;
