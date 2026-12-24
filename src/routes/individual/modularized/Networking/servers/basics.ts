import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/Networking/servers/basics/fundamentals';
import HardwareAndFormFactors from '@/routes/individual/modularized/Networking/servers/basics/hardwareAndFormFactors';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...HardwareAndFormFactors,
];

export default Basics;
