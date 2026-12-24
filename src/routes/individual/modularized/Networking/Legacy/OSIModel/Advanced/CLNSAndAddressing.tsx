import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const NSAPStructure = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/CLNSAndAddressing/NSAPStructure'));
const CLNPHeaders = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/CLNSAndAddressing/CLNPHeaders'));

const CLNSAndAddressing: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/advanced/clns-and-addressing/nsap-structure',
    element: <NSAPStructure />,
  },
  {
    path: '/networking/legacy/osi-model/advanced/clns-and-addressing/clnp-headers',
    element: <CLNPHeaders />,
  },
];

export default CLNSAndAddressing;
