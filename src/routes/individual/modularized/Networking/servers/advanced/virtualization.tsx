import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Hypervisors = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/virtualization/hypervisors'));
const VmsVsContainers = lazy(() => import('@/pages/mainTabs/Networking/servers/advanced/virtualization/vmsVsContainers'));

const Virtualization: RouteObject[] = [
  {
    path: '/networking/servers/advanced/virtualization/hypervisors',
    element: <Hypervisors />,
  },
  {
    path: '/networking/servers/advanced/virtualization/vms-vs-containers',
    element: <VmsVsContainers />,
  },
];

export default Virtualization;
