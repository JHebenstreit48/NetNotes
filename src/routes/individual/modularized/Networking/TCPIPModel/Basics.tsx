import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Basics/fundamentals/Introduction'));
const History = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Basics/fundamentals/History'));
const ProtocolStack = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Basics/fundamentals/ProtocolStack'));
const DecimalVsHexadecimal = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Basics/fundamentals/DecimalVsHexadecimal'));

const Basics: RouteObject[] = [
  {
    path: '/networking/tcp-ip-model/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/tcp-ip-model/basics/fundamentals/history',
    element: <History />,
  },
  {
    path: '/networking/tcp-ip-model/basics/fundamentals/protocol-stack',
    element: <ProtocolStack />,
  },
  {
    path: '/networking/tcp-ip-model/basics/fundamentals/decimal-vs-hexadecimal',
    element: <DecimalVsHexadecimal />,
  }
];

export default Basics;