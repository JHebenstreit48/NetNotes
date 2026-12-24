import type { Subpage } from '@/types/navigation';

import Concepts from '@/navigation/individual/modularized/networking/Switching/Advanced/vlans/concepts';
import Operations from '@/navigation/individual/modularized/networking/Switching/Advanced/vlans/operations';
import Routing from '@/navigation/individual/modularized/networking/Switching/Advanced/vlans/routing';
import SecurityAndDesign from '@/navigation/individual/modularized/networking/Switching/Advanced/vlans/securityAndDesign';

const VLANs: Subpage = {
  name: 'VLANs',
  subpages: [
    Concepts,
    Operations,
    Routing,
    SecurityAndDesign,
  ],
};

export default VLANs;
