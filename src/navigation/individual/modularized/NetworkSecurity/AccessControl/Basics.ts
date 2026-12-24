import type { Subpage } from '@/types/navigation';

import AAARBAC from '@/navigation/individual/modularized/NetworkSecurity/AccessControl/Basics/aaaRBAC';
import Contexts from '@/navigation/individual/modularized/NetworkSecurity/AccessControl/Basics/contexts';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    AAARBAC,
    Contexts,
  ],
};

export default Basics;
