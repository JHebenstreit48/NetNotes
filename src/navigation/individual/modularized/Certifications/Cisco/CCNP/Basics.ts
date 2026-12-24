import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Basics/overview';
import ENCOR from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Basics/encor';
import PlanningAndStudy from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Basics/planningAndStudy';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Overview,
    ENCOR,
    PlanningAndStudy,
  ],
};

export default Basics;
