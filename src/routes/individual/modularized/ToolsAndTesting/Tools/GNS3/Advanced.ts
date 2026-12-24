import { RouteObject } from 'react-router-dom';

import ServersAndPerformance from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/ServersAndPerformance';
import Connectivity from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/Connectivity';
import ContainersAndVMs from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/ContainersAndVMs';
import AutomationAndAPIs from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/AutomationAndAPIs';

const Advanced: RouteObject[] = [
  ...ServersAndPerformance,
  ...Connectivity,
  ...ContainersAndVMs,
  ...AutomationAndAPIs,
];

export default Advanced;
