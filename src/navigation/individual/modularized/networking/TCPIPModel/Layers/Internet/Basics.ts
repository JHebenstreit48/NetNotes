import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/fundamentals';
import IPAddressing from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/ipAddressing';
import ICMPAndCommands from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/icmpAndCommands';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    IPAddressing,
    ICMPAndCommands,
  ],
};

export default Basics;
