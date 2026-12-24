import type { Subpage } from '@/types/navigation';

import SiteToSite from '@/navigation/individual/modularized/NetworkSecurity/VPNAndTunneling/Basics/siteToSite';
import RemoteAccess from '@/navigation/individual/modularized/NetworkSecurity/VPNAndTunneling/Basics/remoteAccess';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    SiteToSite,
    RemoteAccess,
  ],
};

export default Basics;
