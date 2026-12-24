import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/VoIP/Foundations/Basics/fundamentals';
import CallBasics from '@/navigation/individual/modularized/VoIP/Foundations/Basics/callBasics';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CallBasics,
  ],
};

export default Basics;
