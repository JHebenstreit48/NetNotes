import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HostKeyVerification = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/advanced/securityAndSpecialCommands/hostKeyVerification'));
const SpecialCommands = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/advanced/securityAndSpecialCommands/specialCommands'));

const SecurityAndSpecialCommands: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/security-and-special-commands/host-key-verification',
    element: <HostKeyVerification />,
  },
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/security-and-special-commands/special-commands',
    element: <SpecialCommands />,
  },
];

export default SecurityAndSpecialCommands;
