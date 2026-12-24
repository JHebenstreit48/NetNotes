import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Dynamic/Introduction'));
const MetricsAndDecisionMaking = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Dynamic/MetricsAndDecisionMaking'));
const ConfigurationScenarios = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Dynamic/ConfigurationScenarios'));

const Dynamic: RouteObject[] = [
  {
    path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic-routing/dynamic/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic-routing/dynamic/metrics-and-decision-making',
    element: <MetricsAndDecisionMaking />,
  },
  {
    path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic-routing/dynamic/configuration-scenarios',
    element: <ConfigurationScenarios />,
  },
];

export default Dynamic;
