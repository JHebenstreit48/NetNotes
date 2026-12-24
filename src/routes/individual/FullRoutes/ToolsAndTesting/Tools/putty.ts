import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/Basics';
import Advanced from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/advanced';

const PuTTy: RouteObject[] = [
  ...Basics,
  ...Advanced,
];
export default PuTTy;