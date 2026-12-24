import { RouteObject } from 'react-router-dom';

import RealWorldVoIP from '@/routes/individual/modularized/VoIP/Foundations/Advanced/RealWorldVoIP';
import SecurityOverview from '@/routes/individual/modularized/VoIP/Foundations/Advanced/SecurityOverview';

const Advanced: RouteObject[] = [
  ...RealWorldVoIP,
  ...SecurityOverview,
];

export default Advanced;
