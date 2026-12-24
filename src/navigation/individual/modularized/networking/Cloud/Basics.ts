import type { Subpage } from '@/types/navigation';

import ManagementModels from '@/navigation/individual/modularized/networking/Cloud/Basics/managementModels';
import Provisioning from '@/navigation/individual/modularized/networking/Cloud/Basics/provisioning';
import Monitoring from '@/navigation/individual/modularized/networking/Cloud/Basics/monitoring';
import ChangeOps from '@/navigation/individual/modularized/networking/Cloud/Basics/changeOps';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    ManagementModels,
    Provisioning,
    Monitoring,
    ChangeOps,
  ],
};

export default Basics;
