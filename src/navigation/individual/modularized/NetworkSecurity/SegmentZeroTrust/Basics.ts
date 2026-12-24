import type { Subpage } from '@/types/navigation';

import Segmentation from '@/navigation/individual/modularized/NetworkSecurity/SegmentZeroTrust/Basics/segmentation';
import ZeroTrust from '@/navigation/individual/modularized/NetworkSecurity/SegmentZeroTrust/Basics/zeroTrust';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Segmentation,
    ZeroTrust,
  ],
};

export default Basics;
