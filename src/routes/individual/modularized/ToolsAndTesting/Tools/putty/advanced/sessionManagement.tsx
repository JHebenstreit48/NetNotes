import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ScrollbackAndTerminalSettings = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/advanced/sessionManagement/scrollbackAndTerminalSettings'));
const EventLog = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/putty/advanced/sessionManagement/eventLog'));

const SessionManagement: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/session-management/scrollback-and-terminal-settings',
    element: <ScrollbackAndTerminalSettings />,
  },
  {
    path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/session-management/event-log',
    element: <EventLog />,
  },
];

export default SessionManagement;
