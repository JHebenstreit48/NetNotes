import type { Subpage } from '@/types/navigation';

const RIP: Subpage = {
  name: 'RIP',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/legacy/protocols-and-statuses/basics/rip/introduction',
    },
    {
      name: 'Distance-Vector Ops',
      path: '/networking/legacy/protocols-and-statuses/basics/rip/distance-vector-ops',
    },
    {
      name: 'RIP Timers',
      path: '/networking/legacy/protocols-and-statuses/basics/rip/timers',
    },
  ],
};

export default RIP;
