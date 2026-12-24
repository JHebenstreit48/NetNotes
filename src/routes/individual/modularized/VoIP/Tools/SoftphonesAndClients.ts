import { RouteObject } from 'react-router-dom';

import BriaAndLinphone from '@/routes/individual/modularized/VoIP/Tools/SoftphonesAndClients/BriaAndLinphone';
import TeamsAndZoomPhone from '@/routes/individual/modularized/VoIP/Tools/SoftphonesAndClients/TeamsAndZoomPhone';

const SoftphonesAndClients: RouteObject[] = [
  ...BriaAndLinphone,
  ...TeamsAndZoomPhone,
];

export default SoftphonesAndClients;
