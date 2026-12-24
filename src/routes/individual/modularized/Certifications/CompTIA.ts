import { RouteObject } from 'react-router-dom';

import CompTIANetwork from '@/routes/individual/modularized/Certifications/CompTIA/CompTIANetwork';
import CompTIASecurity from '@/routes/individual/modularized/Certifications/CompTIA/CompTIASecurity';

const CompTIA: RouteObject[] = [
  ...CompTIANetwork,
  ...CompTIASecurity,
];

export default CompTIA;
