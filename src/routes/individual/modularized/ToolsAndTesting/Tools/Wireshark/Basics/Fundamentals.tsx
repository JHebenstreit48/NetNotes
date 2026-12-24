import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const InstallAndProfiles = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/Fundamentals/InstallAndProfiles'));
const CaptureInterfaces = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/Fundamentals/CaptureInterfaces'));

const GettingStarted: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/basics/fundamentals/install-and-profiles',
    element: <InstallAndProfiles />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/basics/fundamentals/capture-interfaces',
    element: <CaptureInterfaces />,
  },
];

export default GettingStarted;