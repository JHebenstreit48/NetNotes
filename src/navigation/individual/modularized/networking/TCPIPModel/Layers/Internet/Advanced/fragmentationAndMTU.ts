import type { Subpage } from '@/types/navigation';

const FragmentationAndMTU: Subpage = {
  name: 'Fragmentation & MTU',
  subpages: [
    {
      name: 'IPv4 DF/MF & Reassembly',
      path: '/networking/tcp-ip-model/layers/internet/advanced/fragmentation-and-mtu/ipv4-df-mf-and-reassembly',
    },
    {
      name: 'Path MTU Discovery',
      path: '/networking/tcp-ip-model/layers/internet/advanced/fragmentation-and-mtu/path-mtu-discovery',
    },
  ],
};

export default FragmentationAndMTU;
