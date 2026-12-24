import type { Subpage } from '@/types/navigation';

import CertificatesAndCredentials from '@/navigation/individual/modularized/ToolsAndTesting/Tools/CiscoNetacad/Advanced/certificatesAndCredentials';
import Support from '@/navigation/individual/modularized/ToolsAndTesting/Tools/CiscoNetacad/Advanced/support';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    CertificatesAndCredentials,
    Support,
  ],
};

export default Advanced;
