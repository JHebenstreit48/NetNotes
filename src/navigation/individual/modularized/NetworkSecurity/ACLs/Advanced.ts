import type { Subpage } from '@/types/navigation';

import Extended from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Advanced/extended';
import Examples from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Advanced/examples';
import VerifyTroubleshoot from '@/navigation/individual/modularized/NetworkSecurity/ACLs/Advanced/verifyTroubleshoot';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Extended,
    Examples,
    VerifyTroubleshoot,
  ],
};

export default Advanced;
