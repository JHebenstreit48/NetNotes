import type { Subpage } from '@/types/navigation';

import PracticeTests from '@/navigation/individual/modularized/Certifications/Cisco/CCNA/Advanced/practiceTests';
import PBQsAndLabs from '@/navigation/individual/modularized/Certifications/Cisco/CCNA/Advanced/pbqsAndLabs';
import MockExams from '@/navigation/individual/modularized/Certifications/Cisco/CCNA/Advanced/mockExams';
import WeakAreasAndRetros from '@/navigation/individual/modularized/Certifications/Cisco/CCNA/Advanced/weakAreasAndRetros';
import FinalReview from '@/navigation/individual/modularized/Certifications/Cisco/CCNA/Advanced/finalReview';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PracticeTests,
    PBQsAndLabs,
    MockExams,
    WeakAreasAndRetros,
    FinalReview,
  ],
};

export default Advanced;
