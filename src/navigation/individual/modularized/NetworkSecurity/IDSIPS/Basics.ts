import type { Subpage } from '@/types/navigation';

import Detection from '@/navigation/individual/modularized/NetworkSecurity/IDSIPS/Basics/detection';
import Placement from '@/navigation/individual/modularized/NetworkSecurity/IDSIPS/Basics/placement';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Detection,
    Placement,
  ],
};

export default Basics;
