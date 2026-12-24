import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RIPTimers = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Advanced/RoutingLegacy/RIPTimers'));
const ISISPDUs = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Advanced/RoutingLegacy/ISISPDUs'));

const RoutingLegacy: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/rip/timers',
    element: <RIPTimers />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/isis/pdus',
    element: <ISISPDUs />,
  },
];

export default RoutingLegacy;
