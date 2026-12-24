import type { Subpage } from '@/types/navigation';

import Cisco from '@/navigation/individual/Topics/Certifications/Cisco';
import CompTIA from '@/navigation/individual/Topics/Certifications/comptia';
import DevOps from '@/navigation/individual/Topics/Certifications/devops';

const certifications: Subpage = {
  name: 'Certifications',
  subpages: [
    Cisco,
    CompTIA,
    DevOps,
  ],
};

export default certifications;
