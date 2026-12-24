import { RouteObject } from 'react-router-dom';

import Connecting from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/basics/connecting';
import SessionsAndOutput from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/basics/sessionsAndOutput';

const Basics: RouteObject[] = [
    ...Connecting,
    ...SessionsAndOutput,
];

export default Basics;