import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RackTowerBlade = lazy(() => import('@/pages/mainTabs/Networking/servers/basics/hardwareAndFormFactors/rackTowerBlade'));
const ServerComponents = lazy(() => import('@/pages/mainTabs/Networking/servers/basics/hardwareAndFormFactors/serverComponents'));

const HardwareAndFormFactors: RouteObject[] = [
  {
    path: '/networking/servers/basics/hardware-and-form-factors/rack-tower-blade',
    element: <RackTowerBlade />,
  },
  {
    path: '/networking/servers/basics/hardware-and-form-factors/server-components',
    element: <ServerComponents />,
  },
];

export default HardwareAndFormFactors;
