import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/DevOps/Jenkins/overview';
import Jenkins from '@/navigation/individual/modularized/Certifications/DevOps/Jenkins/jenkins';

const JenkinsNavigation: Subpage = {
  name: 'Jenkins',
  subpages: [
    Overview,
    Jenkins,
  ],
};

export default JenkinsNavigation;
