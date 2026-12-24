import type { Subpage } from '@/types/navigation';

const RingCentral: Subpage = {
  name: 'RingCentral',
  subpages: [
    {
      name: 'Overview',
      path: '/voip/platforms/advanced/ringcentral/overview',
    },
    {
      name: 'Routing & Integrations',
      path: '/voip/platforms/advanced/ringcentral/routing-integrations',
    },
  ],
};

export default RingCentral;
