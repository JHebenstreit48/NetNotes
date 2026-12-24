import type { Subpage } from '@/types/navigation';

import ISENPS from '@/navigation/individual/modularized/NetworkSecurity/AccessControl/Advanced/iseNPS';
import BestPractices from '@/navigation/individual/modularized/NetworkSecurity/AccessControl/Advanced/bestPractices';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ISENPS,
    BestPractices,
  ],
};

export default Advanced;
