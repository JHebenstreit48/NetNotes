import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ESIS = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/OSIRouting/ESIS'));
const ISIS = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/OSIRouting/ISIS'));

const OSIRouting: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/advanced/osi-routing-origins/es-is',
    element: <ESIS />,
  },
  {
    path: '/networking/legacy/osi-model/advanced/osi-routing-origins/is-is-osi',
    element: <ISIS />,
  },
];

export default OSIRouting;
