import type { Subpage } from '@/types/navigation';

import SecurityLegacy from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Advanced/securityLegacy';
import CompatAndInterop from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Advanced/compatAndInterop';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SecurityLegacy,
    CompatAndInterop,
  ],
};

export default Advanced;
