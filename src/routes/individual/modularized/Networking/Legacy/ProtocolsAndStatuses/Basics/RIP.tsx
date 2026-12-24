import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RIPOverview = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/RIP/RIPOverview'));
const DistanceVectorOps = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/RIP/DistanceVectorOps'));

const RIP: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/rip/introduction',
    element: <RIPOverview />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/rip/distance-vector-ops',
    element: <DistanceVectorOps />,
  },
];

export default RIP;
