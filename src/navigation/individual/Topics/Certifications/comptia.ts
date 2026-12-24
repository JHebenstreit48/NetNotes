import type { Subpage } from '@/types/navigation';

import NetworkPlus from '@/navigation/individual/modularized/Certifications/CompTIA/NetworkPlus';
import SecurityPlus from '@/navigation/individual/modularized/Certifications/CompTIA/SecurityPlus';

const CompTIA: Subpage = {
  name: 'CompTIA',
  subpages: [
    NetworkPlus,
    SecurityPlus,
  ],
};

export default CompTIA;
