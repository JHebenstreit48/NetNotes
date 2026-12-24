import type { Subpage } from '@/types/navigation';

const TCPMechanisms: Subpage = {
  name: 'TCP Mechanisms',
  subpages: [
    {
      name: 'Three-Way Handshake',
      path: '/networking/tcp-ip-model/layers/transport/advanced/tcp-mechanisms/three-way-handshake',
    },
    {
      name: 'Acknowledgment/Sequencing',
      path: '/networking/tcp-ip-model/layers/transport/advanced/tcp-mechanisms/acknowledgment-sequencing',
    },
    {
      name: 'Windowing/Congestion Control',
      path: '/networking/tcp-ip-model/layers/transport/advanced/tcp-mechanisms/windowing-congestion-control',
    },
  ],
};

export default TCPMechanisms;
