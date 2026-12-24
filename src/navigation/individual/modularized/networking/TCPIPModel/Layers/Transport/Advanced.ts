import type { Subpage } from '@/types/navigation';

import TCPMechanisms from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Advanced/tcpMechanisms';
import UDP from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Advanced/udp';
import Multiplexing from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Transport/Advanced/multiplexing';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    TCPMechanisms,
    UDP,
    Multiplexing,
  ],
};

export default Advanced;
