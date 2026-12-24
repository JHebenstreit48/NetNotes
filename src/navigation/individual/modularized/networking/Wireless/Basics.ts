import type { Subpage } from '@/types/navigation';

import Eight0211Fundamentals from '@/navigation/individual/modularized/networking/Wireless/Basics/eight0211Fundamentals';
import Architecture from '@/navigation/individual/modularized/networking/Wireless/Basics/architecture';
import Association from '@/navigation/individual/modularized/networking/Wireless/Basics/association';
import Troubleshooting from '@/navigation/individual/modularized/networking/Wireless/Basics/troubleshooting';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Eight0211Fundamentals,
    Architecture,
    Association,
    Troubleshooting,
  ],
};

export default Basics;
