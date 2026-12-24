import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/DevOps/Jenkins/Overview';
import JenkinsInCICD from '@/routes/individual/modularized/Certifications/DevOps/Jenkins/JenkinsInCICD';

const Jenkins: RouteObject[] = [
  ...Overview,
  ...JenkinsInCICD,
];

export default Jenkins;
