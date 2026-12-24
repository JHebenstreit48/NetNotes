import type { Subpage } from '@/types/navigation';

import VLANs from '@/navigation/individual/modularized/networking/Switching/Advanced/vlans';
import STP from '@/navigation/individual/modularized/networking/Switching/Advanced/stp';
import EtherChannel from '@/navigation/individual/modularized/networking/Switching/Advanced/etherchannel';
import EdgeServices from '@/navigation/individual/modularized/networking/Switching/Advanced/edgeServices';
import QoS from '@/navigation/individual/modularized/networking/Switching/Advanced/qos';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    VLANs,
    STP,
    EtherChannel,
    EdgeServices,
    QoS,
  ],
};

export default Advanced;
