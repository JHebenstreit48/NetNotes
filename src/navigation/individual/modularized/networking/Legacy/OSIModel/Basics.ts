import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Basics/Fundamentals';
import PDUsAndSAP from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Basics/PDUsAndSAP';
import ServicePrimitives from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Basics/ServicePrimitives';
import Presentation from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Basics/Presentation';
import Session from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Basics/session';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    PDUsAndSAP,
    ServicePrimitives,
    Presentation,
    Session,
  ],
};

export default Basics;
