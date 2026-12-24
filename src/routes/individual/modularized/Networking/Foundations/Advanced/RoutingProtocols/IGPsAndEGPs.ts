import { RouteObject } from 'react-router-dom';

import Igps from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/IGPsAndEGPs/igps';
import Egps from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/IGPsAndEGPs/egps';

const IGPsAndEGPs: RouteObject[] = [
  ...Igps,
  ...Egps,
];

export default IGPsAndEGPs;
