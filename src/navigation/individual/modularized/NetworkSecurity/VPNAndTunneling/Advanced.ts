import type { Subpage } from '@/types/navigation';

import DMVPN from '@/navigation/individual/modularized/NetworkSecurity/VPNAndTunneling/Advanced/dmvpn';
import SSLVPN from '@/navigation/individual/modularized/NetworkSecurity/VPNAndTunneling/Advanced/sslVPN';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    DMVPN,
    SSLVPN,
  ],
};

export default Advanced;
