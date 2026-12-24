import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/VoIP/Platforms/Basics/foundations';
import Capabilities from '@/navigation/individual/modularized/VoIP/Platforms/Basics/capabilities';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    Capabilities,
  ],
};

export default Basics;
