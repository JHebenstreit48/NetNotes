import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/CompTIA/CompTIANetwork/Overview';
import ExamDomains from '@/routes/individual/modularized/Certifications/CompTIA/CompTIANetwork/ExamDomains';

const CompTIANetwork: RouteObject[] = [
  ...Overview,
  ...ExamDomains,
];

export default CompTIANetwork;
