import { RouteObject } from 'react-router-dom';

import ConcentrationExams from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Advanced/ConcentrationExams';
import PracticeAndLabs from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Advanced/PracticeAndLabs';
import MockExams from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Advanced/MockExams';
import Resources from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Advanced/Resources';

const Advanced: RouteObject[] = [
  ...ConcentrationExams,
  ...PracticeAndLabs,
  ...MockExams,
  ...Resources,
];

export default Advanced;
