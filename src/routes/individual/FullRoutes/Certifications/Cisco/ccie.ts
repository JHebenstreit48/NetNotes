import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics';
import Advanced from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Advanced';

const CCIE: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default CCIE;
