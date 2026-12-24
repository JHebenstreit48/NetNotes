import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics';
import Advanced from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Advanced';

const DevNet: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default DevNet;
