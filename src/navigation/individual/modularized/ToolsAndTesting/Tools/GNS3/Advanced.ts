import type { Subpage } from '@/types/navigation';

import ServersAndPerformance from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/serversAndPerformance';
import Connectivity from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/connectivity';
import ContainersAndVMs from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/containersAndVMs';
import AutomationAndAPIs from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Advanced/automationAndAPIs';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ServersAndPerformance,
    Connectivity,
    ContainersAndVMs,
    AutomationAndAPIs,
  ],
};

export default Advanced;
