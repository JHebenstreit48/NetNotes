import type { Subpage } from '@/types/navigation';

const EdgeServices: Subpage = {
  name: 'Edge Services',
  subpages: [
    {
      name: 'Port Security',
      path: '/networking/switching/advanced/edge-services/port-security',
    },
    {
      name: 'Storm Control',
      path: '/networking/switching/advanced/edge-services/storm-control',
    },
  ],
};

export default EdgeServices;
