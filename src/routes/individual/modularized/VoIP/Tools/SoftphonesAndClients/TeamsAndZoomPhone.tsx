import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SIPGatewaysAndInterop = lazy(() => import('@/pages/mainTabs/VoIP/Tools/SoftphonesAndClients/TeamsAndZoomPhone/SIPGatewaysAndInterop'));
const CallQualityMOSAndCAC = lazy(() => import('@/pages/mainTabs/VoIP/Tools/SoftphonesAndClients/TeamsAndZoomPhone/CallQualityMOSAndCAC'));

const TeamsAndZoomPhone: RouteObject[] = [
  {
    path: '/voip/tools/softphones/clients/teams-zoom/sip-gateways',
    element: <SIPGatewaysAndInterop />,
  },
  {
    path: '/voip/tools/softphones/clients/teams-zoom/quality-mos-cac',
    element: <CallQualityMOSAndCAC />,
  },
];

export default TeamsAndZoomPhone;
