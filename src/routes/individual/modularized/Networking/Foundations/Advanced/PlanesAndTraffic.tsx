import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DataVsControlVsMgmt = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/PlanesAndTraffic/DataVsControlVsMgmt'));
const UnicastMulticastBroadcast = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/PlanesAndTraffic/UnicastMulticastBroadcast'));
const PlaneProtectionAndSecurity = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/PlanesAndTraffic/planeProtectionAndSecurity'));

const PlanesAndTraffic: RouteObject[] = [
  {
    path: '/networking/foundations/advanced/planes-and-traffic/data-vs-control-vs-management',
    element: <DataVsControlVsMgmt />,
  },
  {
    path: '/networking/foundations/advanced/planes-and-traffic/unicast-multicast-broadcast',
    element: <UnicastMulticastBroadcast />,
  },
  {
    path: '/networking/foundations/advanced/planes-and-traffic/plane-protection-and-security',
    element: <PlaneProtectionAndSecurity />,
  },
];

export default PlanesAndTraffic;
