import type { Subpage } from '@/types/navigation';

import ProgramOverview from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Basics/programOverview';
import Associate200901 from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Basics/associate200901';
import Professional from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Basics/professional';
import Expert from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Basics/expert';
import Resources from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Basics/resources';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    ProgramOverview,
    Associate200901,
    Professional,
    Expert,
    Resources,
  ],
};

export default Basics;
