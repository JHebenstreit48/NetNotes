import type { Subpage } from '@/types/navigation';

const EtherChannel: Subpage = {
  name: 'EtherChannel',
  subpages: [
    {
      name: 'LACP & PAgP',
      path: '/networking/switching/advanced/etherchannel/lacp-and-pagp',
    },
    {
      name: 'Load Balancing & Design',
      path: '/networking/switching/advanced/etherchannel/load-balancing-and-design',
    },
  ],
};

export default EtherChannel;
