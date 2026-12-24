import type { Subpage } from '@/types/navigation';

import Engines from '@/navigation/individual/modularized/NetworkSecurity/IDSIPS/Advanced/engines';
import Evasion from '@/navigation/individual/modularized/NetworkSecurity/IDSIPS/Advanced/evasion';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Engines,
    Evasion,
  ],
};

export default Advanced;
