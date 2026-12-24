import type { Subpage } from '@/types/navigation';

const Microsegmentation: Subpage = {
  name: 'Microsegmentation',
  subpages: [
    {
      name: 'Host / Hypervisor Controls',
      path: '/segmentation/advanced/microseg/host-hypervisor',
    },
    {
      name: 'TrustSec / SGT',
      path: '/segmentation/advanced/microseg/trustsec-sgt',
    },
  ],
};

export default Microsegmentation;
