import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Layer 2 Switching',
      path: '/networking/switching/basics/fundamentals/layer-2-switching',
    },
    {
      name: 'MAC Address Table',
      path: '/networking/switching/basics/fundamentals/mac-address-table',
    },
    {
      name: 'CDP & LLDP',
      path: '/networking/switching/basics/fundamentals/cdp-and-lldp',
    },
  ],
};

export default Fundamentals;
