import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Basics/overview';
import Standard from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Basics/standard';
import WildcardMasks from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Basics/wildcardMasks';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Overview,
    Standard,
    WildcardMasks,
  ],
};

export default Basics;
