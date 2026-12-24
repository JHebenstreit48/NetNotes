import type { Subpage } from '@/types/navigation';

import Media from '@/navigation/individual/modularized/VoIP/Diagnostics/Advanced/media';
import Signaling from '@/navigation/individual/modularized/VoIP/Diagnostics/Advanced/signaling';
import Provisioning from '@/navigation/individual/modularized/VoIP/Diagnostics/Advanced/provisioning';
import TLSSRTP from '@/navigation/individual/modularized/VoIP/Diagnostics/Advanced/tlsSRTP';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Media,
    Signaling,
    Provisioning,
    TLSSRTP,
  ],
};

export default Advanced;
