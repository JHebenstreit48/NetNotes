import { RouteObject } from 'react-router-dom';

import PracticeAndLabs from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Advanced/PracticeAndLabs';
import MockExams from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Advanced/MockExams';
import BlueprintPlans from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Advanced/BlueprintPlans';
import ToolsAndEnvironments from '@/routes/individual/modularized/Certifications/Cisco/DevNet/Advanced/ToolsAndEnvironments';

const Advanced: RouteObject[] = [
  ...PracticeAndLabs,
  ...MockExams,
  ...BlueprintPlans,
  ...ToolsAndEnvironments,
];

export default Advanced;
