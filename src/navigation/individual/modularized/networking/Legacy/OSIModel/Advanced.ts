import type { Subpage } from '@/types/navigation';

import TransportClasses from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Advanced/transportClasses';
import CLNSAndAddressing from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Advanced/clnsAndAddressing';
import OSIRoutingOrigins from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Advanced/osiRoutingOrigins';
import InterworkingAndMapping from '@/navigation/individual/modularized/networking/Legacy/OSIModel/Advanced/interworkingAndMapping';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    TransportClasses,
    CLNSAndAddressing,
    OSIRoutingOrigins,
    InterworkingAndMapping,
  ],
};

export default Advanced;
