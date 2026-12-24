import { RouteObject } from 'react-router-dom';

import Overview from '@/routes/individual/modularized/Certifications/DevOps/Docker/Overview';
import ExamTopics from '@/routes/individual/modularized/Certifications/DevOps/Docker/ExamTopics';

const Docker: RouteObject[] = [
  ...Overview,
  ...ExamTopics,
];

export default Docker;
