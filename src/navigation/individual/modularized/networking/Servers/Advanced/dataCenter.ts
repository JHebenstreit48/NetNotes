import type { Subpage } from '@/types/navigation';

const DataCenter: Subpage = {
  name: 'Data Center Concepts',
  subpages: [
    {
      name: 'Redundancy & Uptime',
      path: '/networking/servers/advanced/data-center/redundancy-and-uptime',
    },
    {
      name: 'Cooling & Power',
      path: '/networking/servers/advanced/data-center/cooling-and-power',
    },
  ],
};

export default DataCenter;
