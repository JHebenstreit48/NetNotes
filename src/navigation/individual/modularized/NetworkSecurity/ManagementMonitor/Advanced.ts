import type { Subpage } from '@/types/navigation';

import Telemetry from '@/navigation/individual/modularized/NetworkSecurity/ManagementMonitor/Advanced/telemetry';
import SIEM from '@/navigation/individual/modularized/NetworkSecurity/ManagementMonitor/Advanced/siem';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Telemetry,
    SIEM,
  ],
};

export default Advanced;
