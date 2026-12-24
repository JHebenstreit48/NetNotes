import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/VoIP/Diagnostics/Basics';
import Advanced from '@/routes/individual/modularized/VoIP/Diagnostics/Advanced';

const Diagnostics: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Diagnostics;
