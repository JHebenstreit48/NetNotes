import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics/Overview';
import Tracks from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics/Tracks';
import WrittenExam from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics/WrittenExam';
import LabFundamentals from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics/LabFundamentals';
import PrepFoundations from '@/routes/individual/modularized/Certifications/Cisco/CCIE/Basics/PrepFoundations';

const Basics: RouteObject[] = [
  ...Overview,
  ...Tracks,
  ...WrittenExam,
  ...LabFundamentals,
  ...PrepFoundations,
];

export default Basics;
