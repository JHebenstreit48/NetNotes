import { RouteObject } from 'react-router-dom';

import PracticeTests from '@/routes/individual/modularized/Certifications/Cisco/CCNA/Advanced/PracticeTests';
import PBQsAndLabs from '@/routes/individual/modularized/Certifications/Cisco/CCNA/Advanced/PBQsAndLabs';
import MockExams from '@/routes/individual/modularized/Certifications/Cisco/CCNA/Advanced/MockExams';
import WeakAreasAndRetros from '@/routes/individual/modularized/Certifications/Cisco/CCNA/Advanced/WeakAreasAndRetros';
import FinalReview from '@/routes/individual/modularized/Certifications/Cisco/CCNA/Advanced/FinalReview';

const Advanced: RouteObject[] = [
  ...PracticeTests,
  ...PBQsAndLabs,
  ...MockExams,
  ...WeakAreasAndRetros,
  ...FinalReview,
];

export default Advanced;
