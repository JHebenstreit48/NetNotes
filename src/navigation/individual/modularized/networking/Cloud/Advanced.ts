import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/networking/Cloud/Advanced/architecture';
import HAAndScale from '@/navigation/individual/modularized/networking/Cloud/Advanced/haAndScale';
import AutomationAndAPIs from '@/navigation/individual/modularized/networking/Cloud/Advanced/automationAndAPIs';
import Troubleshooting from '@/navigation/individual/modularized/networking/Cloud/Advanced/troubleshooting';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    HAAndScale,
    AutomationAndAPIs,
    Troubleshooting,
  ],
};

export default Advanced;
