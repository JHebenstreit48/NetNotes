import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/CompTIA/SecurityPlus/overview';
import Domains from '@/navigation/individual/modularized/Certifications/CompTIA/SecurityPlus/domains';

const SecurityPlusNavigation: Subpage = {
  name: 'CompTIA Security+',
  subpages: [
    Overview,
    Domains,
  ],
};

export default SecurityPlusNavigation;
