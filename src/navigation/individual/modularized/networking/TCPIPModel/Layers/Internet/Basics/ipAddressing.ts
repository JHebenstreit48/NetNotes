import type { Subpage } from '@/types/navigation';

import IPv4 from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/ipAddressing/ipv4';
import IPv6 from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/ipAddressing/ipv6';
import SubnettingAndGateways from '@/navigation/individual/modularized/networking/TCPIPModel/Layers/Internet/Basics/ipAddressing/subnettingAndGateways';

const IPAddressing: Subpage = {
  name: 'IP Addressing',
  subpages: [
    IPv4,
    IPv6,
    SubnettingAndGateways,
  ],
};

export default IPAddressing;
