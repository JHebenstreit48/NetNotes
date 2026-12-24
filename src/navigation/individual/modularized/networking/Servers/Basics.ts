import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/Servers/Basics/fundamentals';
import HardwareAndFormFactors from '@/navigation/individual/modularized/networking/Servers/Basics/hardwareAndFormFactors';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    HardwareAndFormFactors,
  ],
};

export default Basics;
