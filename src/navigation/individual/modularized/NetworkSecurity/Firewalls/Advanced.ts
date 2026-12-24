import type { Subpage } from '@/types/navigation';

import NGFW from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Advanced/ngfw';
import Policy from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Advanced/policy';
import HighAvailability from '@/navigation/individual/modularized/NetworkSecurity/Firewalls/Advanced/highAvailability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    NGFW,
    Policy,
    HighAvailability,
  ],
};

export default Advanced;
