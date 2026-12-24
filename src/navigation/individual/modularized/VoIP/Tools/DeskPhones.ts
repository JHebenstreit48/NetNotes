import type { Subpage } from '@/types/navigation';

import CiscoDeskPhones from '@/navigation/individual/modularized/VoIP/Tools/DeskPhones/Cisco';
import AvayaDeskPhones from '@/navigation/individual/modularized/VoIP/Tools/DeskPhones/Avaya';
import PolycomDeskPhones from '@/navigation/individual/modularized/VoIP/Tools/DeskPhones/Polycom';

const DeskPhones: Subpage = {
  name: 'VoIP Desk Phones',
  subpages: [
    CiscoDeskPhones,
    AvayaDeskPhones,
    PolycomDeskPhones,
  ],
};

export default DeskPhones;
