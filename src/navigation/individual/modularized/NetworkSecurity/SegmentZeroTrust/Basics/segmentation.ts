import type { Subpage } from '@/types/navigation';

const Segmentation: Subpage = {
  name: 'Segmentation',
  subpages: [
    {
      name: 'VLANs vs VRFs',
      path: '/segmentation/basics/segmentation/vlans-vs-vrfs',
    },
    {
      name: 'North–South vs East–West',
      path: '/segmentation/basics/segmentation/ns-vs-ew',
    },
  ],
};

export default Segmentation;
