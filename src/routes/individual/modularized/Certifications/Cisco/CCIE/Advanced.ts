import { RouteObject } from 'react-router-dom';

import LabStrategy from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Advanced/LabStrategy';
import MockLabs from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Advanced/MockLabs';
import Troubleshooting from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Advanced/Troubleshooting';
import Resources from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Advanced/Resources';

const Advanced: RouteObject[] = [
  ...LabStrategy,
  ...MockLabs,
  ...Troubleshooting,
  ...Resources,
];

export default Advanced;
