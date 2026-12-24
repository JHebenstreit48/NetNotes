import type { Subpage } from '@/types/navigation';

import DeskPhones from '@/navigation/individual/modularized/VoIP/Tools/DeskPhones';
import Softphones from '@/navigation/individual/modularized/VoIP/Tools/Softphones';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    DeskPhones,
    Softphones,
  ],
};

export default Tools;
