import type { Subpage } from '@/types/navigation';

import SecureAccess from '@/navigation/individual/modularized/NetworkSecurity/ManagementMonitor/Basics/secureAccess';
import Logging from '@/navigation/individual/modularized/NetworkSecurity/ManagementMonitor/Basics/logging';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    SecureAccess,
    Logging,
  ],
};

export default Basics;
