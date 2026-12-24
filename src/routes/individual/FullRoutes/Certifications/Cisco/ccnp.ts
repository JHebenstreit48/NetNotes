import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Basics';
import Advanced from '@/routes/individual/modularized/Certifications/Cisco/CCNP/Advanced';

const CCNP: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default CCNP;
