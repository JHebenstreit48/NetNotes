import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ISISOverview = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/ISIS/ISISOverview'));
const LevelsAndAreas = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/ISIS/LevelsAndAreas'));

const ISIS: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/isis/introduction',
    element: <ISISOverview />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/isis/levels-and-areas',
    element: <LevelsAndAreas />,
  },
];

export default ISIS;
