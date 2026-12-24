import { RouteObject } from "react-router-dom";

import Static from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Static';
import Dynamic from '@/routes/individual/modularized/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Dynamic';

const StaticAndDynamic: RouteObject[] = [
    ...Static,
    ...Dynamic,
];

export default StaticAndDynamic;