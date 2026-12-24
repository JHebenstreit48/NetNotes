import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/servers/basics/fundamentals/introduction'));
const ClientServerModel = lazy(() => import('@/pages/mainTabs/Networking/servers/basics/fundamentals/clientServerModel'));

const Fundamentals: RouteObject[] = [
  {
    path: '/networking/servers/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/servers/basics/fundamentals/client-server-model',
    element: <ClientServerModel />,
  },
];

export default Fundamentals;
