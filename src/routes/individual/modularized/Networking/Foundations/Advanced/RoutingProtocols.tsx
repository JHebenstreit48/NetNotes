import { RouteObject } from "react-router-dom";

import StaticAndDynamic from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic';
import IGPsAndEGPs from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/IGPsAndEGPs';

const RoutingProtocols: RouteObject[] = [
    ...StaticAndDynamic,
    ...IGPsAndEGPs,
];

export default RoutingProtocols;