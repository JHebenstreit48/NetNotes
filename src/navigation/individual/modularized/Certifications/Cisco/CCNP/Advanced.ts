import type { Subpage } from '@/types/navigation';

import ConcentrationExams from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Advanced/concentrationExams';
import PracticeAndLabs from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Advanced/practiceAndLabs';
import MockExams from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Advanced/mockExams';
import Resources from '@/navigation/individual/modularized/Certifications/Cisco/CCNP/Advanced/resources';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ConcentrationExams,
    PracticeAndLabs,
    MockExams,
    Resources,
  ],
};

export default Advanced;
