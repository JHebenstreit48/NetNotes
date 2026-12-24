import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/Networking/servers/basics';
import Advanced from '@/routes/individual/modularized/Networking/servers/advanced';

const Servers: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Servers;
