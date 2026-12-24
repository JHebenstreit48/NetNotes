import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Basics/fundamentals';
import Ports from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Basics/ports';
import Reliability from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Basics/reliability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Ports,
    Reliability,
  ],
};

export default Basics;
