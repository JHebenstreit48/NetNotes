import type { Subpage } from '@/types/navigation';

const Contexts: Subpage = {
  name: 'Access Contexts',
  subpages: [
    {
      name: 'Network Access (802.1X overview)',
      path: '/access/basics/contexts/network-access-8021x',
    },
    {
      name: 'Device Admin (TACACS+)',
      path: '/access/basics/contexts/device-admin',
    },
  ],
};

export default Contexts;
