import { RouteObject } from 'react-router-dom';

import VoIPDeskPhones from '@/routes/individual/modularized/VoIP/Tools/VoIPDeskPhones';
import SoftphonesAndClients from '@/routes/individual/modularized/VoIP/Tools/SoftphonesAndClients';

const Tools: RouteObject[] = [
  ...VoIPDeskPhones,
  ...SoftphonesAndClients,
];

export default Tools;
