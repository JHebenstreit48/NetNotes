import type { Subpage } from '@/types/navigation';

const UDP: Subpage = {
  name: 'UDP Details',
  subpages: [
    {
      name: 'Datagrams & Checksum',
      path: '/networking/tcp-ip-model/layers/transport/advanced/udp/datagrams-and-checksum',
    },
    {
      name: 'Multiplexing/Demux & Use Cases',
      path: '/networking/tcp-ip-model/layers/transport/advanced/udp/multiplexing-demux-use-cases',
    },
  ],
};

export default UDP;
