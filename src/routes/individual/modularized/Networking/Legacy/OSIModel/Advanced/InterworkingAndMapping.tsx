import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OSITCPIPMap = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/InterworkingAndMapping/OSITCPIPMap'));
const GatewaysAndTranslate = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Advanced/InterworkingAndMapping/GatewaysAndTranslate'));

const InterworkingAndMapping: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/advanced/interworking-and-mapping/osi-to-tcpip-map',
    element: <OSITCPIPMap />,
  },
  {
    path: '/networking/legacy/osi-model/advanced/interworking-and-mapping/gateways-and-translate',
    element: <GatewaysAndTranslate />,
  },
];

export default InterworkingAndMapping;
