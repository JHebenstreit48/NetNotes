import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SavingSessions = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/basics/sessionsAndOutput/savingSessions'));
const Logging = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/basics/sessionsAndOutput/logging'));

const SessionsAndOutput: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/basics/sessions-and-output/saving-sessions',
    element: <SavingSessions />,
  },
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/basics/sessions-and-output/logging',
    element: <Logging />,
  },
];

export default SessionsAndOutput;
