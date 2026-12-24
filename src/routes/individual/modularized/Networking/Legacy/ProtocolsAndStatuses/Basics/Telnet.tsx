import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TelnetBasics = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/Telnet/TelnetBasics'));
const MigrateToSSH = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/Telnet/MigrateToSSH'));

const Telnet: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/telnet/introduction',
    element: <TelnetBasics />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/telnet/migrate-to-ssh',
    element: <MigrateToSSH />,
  },
];

export default Telnet;
