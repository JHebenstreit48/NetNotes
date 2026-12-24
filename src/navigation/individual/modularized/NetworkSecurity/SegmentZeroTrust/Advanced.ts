import type { Subpage } from '@/types/navigation';

import Microsegmentation from '@/navigation/individual/modularized/NetworkSecurity/SegmentZeroTrust/Advanced/microsegmentation';
import ZTNA from '@/navigation/individual/modularized/NetworkSecurity/SegmentZeroTrust/Advanced/ztna';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Microsegmentation,
    ZTNA,
  ],
};

export default Advanced;
