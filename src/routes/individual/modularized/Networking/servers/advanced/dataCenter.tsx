import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RedundancyAndUptime = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/dataCenter/redundancyAndUptime'));
const CoolingAndPower = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/dataCenter/coolingAndPower'));

const DataCenter: RouteObject[] = [
  {
    path: '/networking/servers/advanced/data-center/redundancy-and-uptime',
    element: <RedundancyAndUptime />,
  },
  {
    path: '/networking/servers/advanced/data-center/cooling-and-power',
    element: <CoolingAndPower />,
  },
];

export default DataCenter;
