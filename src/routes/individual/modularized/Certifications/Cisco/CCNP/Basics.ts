import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Basics/Overview';
import ENCOR350401 from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Basics/ENCOR350401';
import PlanningAndStudy from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Basics/PlanningAndStudy';

const Basics: RouteObject[] = [
  ...Overview,
  ...ENCOR350401,
  ...PlanningAndStudy,
];

export default Basics;
