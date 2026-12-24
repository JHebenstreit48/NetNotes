import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/igps/introduction'));
const OSPF = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/igps/ospf'));
const EIGRP = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/igps/eigrp'));

const Igps: RouteObject[] = [
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/igps/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/igps/ospf',
    element: <OSPF />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/igps/eigrp',
    element: <EIGRP />,
  },
];

export default Igps;
