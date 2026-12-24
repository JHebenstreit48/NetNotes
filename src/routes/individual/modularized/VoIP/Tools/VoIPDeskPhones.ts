import { RouteObject } from 'react-router-dom';

import CiscoDeskPhones from '@/routes/individual/modularized/VoIP/Tools/VoIPDeskPhones/CiscoDeskPhones';
import AvayaDeskPhones from '@/routes/individual/modularized/VoIP/Tools/VoIPDeskPhones/AvayaDeskPhones';
import PolycomDeskPhones from '@/routes/individual/modularized/VoIP/Tools/VoIPDeskPhones/PolycomDeskPhones';

const VoIPDeskPhones: RouteObject[] = [
  ...CiscoDeskPhones,
  ...AvayaDeskPhones,
  ...PolycomDeskPhones,
];

export default VoIPDeskPhones;
