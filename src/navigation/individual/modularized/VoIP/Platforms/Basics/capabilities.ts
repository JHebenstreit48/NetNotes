import type { Subpage } from '@/types/navigation';

const Capabilities: Subpage = {
  name: 'Common Capabilities',
  subpages: [
    {
      name: 'Call Routing & Queues',
      path: '/voip/platforms/basics/capabilities/call-routing-queues',
    },
    {
      name: 'Numbers, Users, and Endpoints',
      path: '/voip/platforms/basics/capabilities/numbers-users-endpoints',
    },
  ],
};

export default Capabilities;
