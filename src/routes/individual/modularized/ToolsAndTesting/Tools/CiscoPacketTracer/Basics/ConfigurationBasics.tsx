import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CLIAccess = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/ConfigurationBasics/CLIAccess'));
const StartupRunningFiles = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/ConfigurationBasics/StartupRunningFiles'));

const ConfigurationBasics: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/basics/configuration-basics/cli-access',
    element: <CLIAccess />,
  },
  {
    path: '/tools/cisco-packet-tracer/basics/configuration-basics/startup-and-running-files',
    element: <StartupRunningFiles />,
  },
];

export default ConfigurationBasics;
