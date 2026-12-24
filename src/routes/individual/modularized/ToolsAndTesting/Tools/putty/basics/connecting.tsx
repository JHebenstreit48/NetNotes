import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SerialSettings = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/basics/connecting/serialSettings'));
const SerialSessions = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/basics/connecting/serialSessions'));
const SSHAndTelnetSessions = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/basics/connecting/sshAndTelnetSessions'));

const Connecting: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/basics/connecting/serial-settings',
    element: <SerialSettings />,
  },
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/basics/connecting/serial-sessions',
    element: <SerialSessions />,
  },
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/basics/connecting/ssh-and-telnet-sessions',
    element: <SSHAndTelnetSessions />,
  },
];

export default Connecting;