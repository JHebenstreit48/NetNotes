import type { Subpage } from '@/types/navigation';

import BriaAndLinphone from '@/navigation/individual/modularized/VoIP/Tools/Softphones/BriaAndLinphone';
import TeamsAndZoom from '@/navigation/individual/modularized/VoIP/Tools/Softphones/TeamsAndZoom';

const Softphones: Subpage = {
  name: 'Softphones & Clients',
  subpages: [
    BriaAndLinphone,
    TeamsAndZoom,
  ],
};

export default Softphones;
