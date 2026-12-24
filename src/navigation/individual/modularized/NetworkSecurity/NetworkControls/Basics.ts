import type { Subpage } from '@/types/navigation';

import Layer2Protections from '@/navigation/individual/modularized/NetworkSecurity/NetworkControls/Basics/layer2Protections';
import IPv6 from '@/navigation/individual/modularized/NetworkSecurity/NetworkControls/Basics/ipv6';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Layer2Protections,
    IPv6,
  ],
};

export default Basics;
