import type { Subpage } from '@/types/navigation';

const Operations: Subpage = {
  name: 'Operations',
  subpages: [
    {
      name: 'Trunking (802.1Q)',
      path: '/networking/switching/advanced/vlans/operations/trunking-8021q',
    },
    {
      name: 'VLAN Trunking Protocol (VTP)',
      path: '/networking/switching/advanced/vlans/operations/vtp',
    },
  ],
};

export default Operations;
