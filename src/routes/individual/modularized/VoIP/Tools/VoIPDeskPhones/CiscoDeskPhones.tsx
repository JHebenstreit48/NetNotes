import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OverviewAndFamilies = lazy(() => import('@/pages/mainTabs/VoIP/Tools/VoIPDeskPhones/CiscoDeskPhones/OverviewAndFamilies'));
const ModelsDirectory = lazy(() => import('@/pages/mainTabs/VoIP/Tools/VoIPDeskPhones/CiscoDeskPhones/ModelsDirectory'));

const CiscoDeskPhones: RouteObject[] = [
  {
    path: '/voip/tools/deskphones/cisco/overview-families',
    element: <OverviewAndFamilies />,
  },
  {
    path: '/voip/tools/deskphones/cisco/models-directory',
    element: <ModelsDirectory />,
  },
];

export default CiscoDeskPhones;
