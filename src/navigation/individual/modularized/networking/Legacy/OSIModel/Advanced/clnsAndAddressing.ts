import type { Subpage } from '@/types/navigation';

const CLNSAndAddressing: Subpage = {
  name: 'CLNS & Addressing',
  subpages: [
    {
      name: 'NSAP Structure',
      path: '/networking/legacy/osi-model/advanced/clns-and-addressing/nsap-structure',
    },
    {
      name: 'CLNP Headers',
      path: '/networking/legacy/osi-model/advanced/clns-and-addressing/clnp-headers',
    },
  ],
};

export default CLNSAndAddressing;
