import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/CompTIA/NetworkPlus/overview';
import Domains from '@/navigation/individual/modularized/Certifications/CompTIA/NetworkPlus/domains';

const NetworkPlusNavigation: Subpage = {
  name: 'CompTIA Network+',
  subpages: [
    Overview,
    Domains,
  ],
};

export default NetworkPlusNavigation;
