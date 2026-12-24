import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReqIndRespConf = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/ServicePrimitives/ReqIndRespConf'));
const EncapsulationPath = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/ServicePrimitives/EncapsulationPath'));

const ServicePrimitives: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/basics/service-primitives/req-ind-resp-conf',
    element: <ReqIndRespConf />,
  },
  {
    path: '/networking/legacy/osi-model/basics/service-primitives/encapsulation-path',
    element: <EncapsulationPath />,
  },
];

export default ServicePrimitives;
