import type { Subpage } from '@/types/navigation';

const RemoteCapture: Subpage = {
  name: 'Remote Capture',
  subpages: [
    {
      name: 'rpcap/sshdump',
      path: '/tools-and-testing/tools/wireshark/advanced/remote-capture/rpcap-and-sshdump',
    },
    {
      name: 'Ring Buffers & Performance',
      path: '/tools-and-testing/tools/wireshark/advanced/remote-capture/ring-buffers-and-performance',
    },
  ],
};

export default RemoteCapture;
