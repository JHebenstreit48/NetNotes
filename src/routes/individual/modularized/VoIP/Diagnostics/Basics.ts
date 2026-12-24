import { RouteObject } from 'react-router-dom';

import Foundations from '@/routes/individual/modularized/VoIP/Diagnostics/Basics/Foundations';
import TriageWorkflow from '@/routes/individual/modularized/VoIP/Diagnostics/Basics/TriageWorkflow';

const Basics: RouteObject[] = [
  ...Foundations,
  ...TriageWorkflow,
];

export default Basics;
