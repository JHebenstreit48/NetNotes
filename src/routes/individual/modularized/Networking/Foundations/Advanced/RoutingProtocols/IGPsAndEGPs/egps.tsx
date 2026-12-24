import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/egps/introduction'));
const BGP = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/egps/bgp'));
const PolicyAndPathSelection = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/egps/policyAndPathSelection'));

const Egps: RouteObject[] = [
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/egps/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/egps/bgp',
    element: <BGP />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/igps-and-egps/egps/policy-and-path-selection',
    element: <PolicyAndPathSelection />,
  },
];

export default Egps;
