import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics';
import Advanced from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced';

const GNS3: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default GNS3;
