import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Static/Introduction'));
const ConfigurationAndUseCases = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Static/ConfigurationAndUseCases'));
const TroubleshootingAndBestPractices = lazy(() => import('@/pages/mainTabs/Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Static/TroubleshootingAndBestPractices'));

const Static: RouteObject[] = [
    {
        path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic/static/introduction',
        element: <Introduction />,
    },
    {
        path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic/static/configuration-and-use-cases',
        element: <ConfigurationAndUseCases />,
    },
    {
        path: '/networking/foundations/advanced/routing-protocols/static-and-dynamic/static/troubleshooting-and-best-practices',
        element: <TroubleshootingAndBestPractices />,
    },
];

export default Static;