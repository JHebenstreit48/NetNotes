import type { Subpage } from '@/types/navigation';

const STP: Subpage = {
  name: 'STP',
  subpages: [
    {
      name: 'Roles & States',
      path: '/networking/switching/advanced/stp/roles-and-states',
    },
    {
      name: 'Protections (BPDU/Root/Loop Guard)',
      path: '/networking/switching/advanced/stp/protections',
    },
  ],
};

export default STP;
