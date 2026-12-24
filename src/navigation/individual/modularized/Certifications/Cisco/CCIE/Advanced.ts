import type { Subpage } from '@/types/navigation';

import LabStrategy from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Advanced/labStrategy';
import MockLabs from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Advanced/mockLabs';
import Troubleshooting from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Advanced/troubleshooting';
import Resources from '@/navigation/individual/modularized/Certifications/Cisco/CCIE/Advanced/resources';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    LabStrategy,
    MockLabs,
    Troubleshooting,
    Resources,
  ],
};

export default Advanced;
