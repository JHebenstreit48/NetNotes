import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/CompTIA/CompTIASecurity/Overview';
import ExamDomains from '@/routes/individual/modularized/Certifications/CompTIA/CompTIASecurity/ExamDomains';

const CompTIASecurity: RouteObject[] = [
  ...Overview,
  ...ExamDomains,
];

export default CompTIASecurity;
