import { RouteObject } from 'react-router-dom';

import ProgramOverview from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics/ProgramOverview';
import Associate from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics/Associate';
import Professional from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics/Professional';
import Expert from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics/Expert';
import Resources from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Basics/Resources';

const Basics: RouteObject[] = [
  ...ProgramOverview,
  ...Associate,
  ...Professional,
  ...Expert,
  ...Resources,
];

export default Basics;
