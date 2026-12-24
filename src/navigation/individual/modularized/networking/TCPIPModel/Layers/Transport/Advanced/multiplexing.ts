import type { Subpage } from '@/types/navigation';

const Multiplexing: Subpage = {
  name: 'Multiplexing',
  subpages: [
    {
      name: 'Process Demultiplexing',
      path: '/networking/tcp-ip-model/layers/transport/advanced/multiplexing/process-demultiplexing',
    },
    {
      name: 'Ephemeral & Well-Known Ports',
      path: '/networking/tcp-ip-model/layers/transport/advanced/multiplexing/ephemeral-and-well-known-ports',
    },
  ],
};

export default Multiplexing;
