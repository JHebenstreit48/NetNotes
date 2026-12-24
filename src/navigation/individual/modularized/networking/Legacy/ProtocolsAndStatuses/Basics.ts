import type { Subpage } from '@/types/navigation';

import Telnet from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Basics/telnet';
import POP3 from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Basics/pop3';
import RIP from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Basics/rip';
import ISIS from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Basics/isis';
import TFTP from '@/navigation/individual/modularized/networking/Legacy/ProtocolsAndStatuses/Basics/tftp';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Telnet,
    POP3,
    RIP,
    ISIS,
    TFTP,
  ],
};

export default Basics;
