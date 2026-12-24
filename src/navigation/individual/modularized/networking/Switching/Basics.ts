import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/Switching/Basics/fundamentals';
import HardwareAndPortTypes from '@/navigation/individual/modularized/networking/Switching/Basics/hardwareAndPortTypes';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    HardwareAndPortTypes,
  ],
};

export default Basics;
