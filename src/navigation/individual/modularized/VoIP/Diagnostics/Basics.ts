import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/VoIP/Diagnostics/Basics/foundations';
import Triage from '@/navigation/individual/modularized/VoIP/Diagnostics/Basics/triage';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    Triage,
  ],
};

export default Basics;
