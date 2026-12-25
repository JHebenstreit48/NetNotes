import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GatewaysAndDefaultGateways = lazy(
  () => import('@/pages/mainTabs/Glossary/Networking/Foundations/Routers/GatewaysAndDefaultGateways')
);
const RouterInterfacesAndWirelessFeatures = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/Routers/routerInterfacesAndWirelessFeatures'));
const RoutingBasics = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/Routers/routingBasics'));

const Routers: RouteObject[] = [
  {
    path: 'glossary/networking/foundations/routers/gateways-and-default-gateway',
    element: <GatewaysAndDefaultGateways />,
  },
  {
    path: '/glossary/networking/foundations/routers/router-interfaces-and-wireless-features',
    element: <RouterInterfacesAndWirelessFeatures />,
  },
  {
    path: '/glossary/networking/foundations/routers/routing-basics',
    element: <RoutingBasics />,
  },
];

export default Routers;