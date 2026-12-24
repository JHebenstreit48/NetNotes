import type { Subpage } from '@/types/navigation';

import PracticeAndLabs from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Advanced/practiceAndLabs';
import MockExams from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Advanced/mockExams';
import BlueprintPlans from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Advanced/blueprintPlans';
import ToolsAndEnvironments from '@/navigation/individual/modularized/Certifications/Cisco/DevNet/Advanced/toolsAndEnvironments';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PracticeAndLabs,
    MockExams,
    BlueprintPlans,
    ToolsAndEnvironments,
  ],
};

export default Advanced;
