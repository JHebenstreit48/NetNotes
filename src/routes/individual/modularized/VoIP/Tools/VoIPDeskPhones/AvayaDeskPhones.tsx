import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const JSeriesAndPlatforms = lazy(() => import('@/pages/mainTabs/VoIP/Tools/VoIPDeskPhones/AvayaDeskPhones/JSeriesAndPlatforms'));
const ModelsDirectory = lazy(() => import('@/pages/mainTabs/VoIP/Tools/VoIPDeskPhones/AvayaDeskPhones/ModelsDirectory'));

const AvayaDeskPhones: RouteObject[] = [
  {
    path: '/voip/tools/deskphones/avaya/j-series-platforms',
    element: <JSeriesAndPlatforms />,
  },
  {
    path: '/voip/tools/deskphones/avaya/models-directory',
    element: <ModelsDirectory />,
  },
];

export default AvayaDeskPhones;
