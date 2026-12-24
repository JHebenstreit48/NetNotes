import { RouteObject } from "react-router-dom";

import Foundations from '@/routes/individual/FullRoutes/VoIP/Foundations';
import Diagnostics from '@/routes/individual/FullRoutes/VoIP/diagnostics';
import Tools from '@/routes/individual/FullRoutes/VoIP/tools';

const voip: RouteObject[] = [
    ...Foundations,
    ...Diagnostics,
    ...Tools,
];

export default voip;