import type { Subpage } from '@/types/navigation';

import Overview from '@/navigation/individual/modularized/Certifications/DevOps/Docker/overview';
import Topics from '@/navigation/individual/modularized/Certifications/DevOps/Docker/topics';

const DockerNavigation: Subpage = {
  name: 'Docker',
  subpages: [
    Overview,
    Topics,
  ],
};

export default DockerNavigation;
