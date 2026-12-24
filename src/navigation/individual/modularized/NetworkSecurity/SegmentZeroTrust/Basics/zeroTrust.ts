import type { Subpage } from '@/types/navigation';

const ZeroTrust: Subpage = {
  name: 'Zero Trust',
  subpages: [
    {
      name: 'Principles',
      path: '/segmentation/basics/zero-trust/principles',
    },
    {
      name: 'Identity & Microperimeters',
      path: '/segmentation/basics/zero-trust/identity-microperimeters',
    },
  ],
};

export default ZeroTrust;
