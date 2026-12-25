import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const NetworkingDevicesOverview = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/devicesAndModels/networkingDevicesOverview'));
const HubVsSwitchVsRouter = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/devicesAndModels/hubVsSwitchVsRouter'));
const LayeredModels = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/devicesAndModels/layeredModels'));

const DevicesAndModels: RouteObject[] = [
  {
    path: '/glossary/networking/foundations/devices-and-models/networking-devices-overview',
    element: <NetworkingDevicesOverview />,
  },
  {
    path: '/glossary/networking/foundations/devices-and-models/hub-vs-switch-vs-router',
    element: <HubVsSwitchVsRouter />,
  },
  {
    path: '/glossary/networking/foundations/devices-and-models/layered-models',
    element: <LayeredModels />,
  },
];

export default DevicesAndModels;
