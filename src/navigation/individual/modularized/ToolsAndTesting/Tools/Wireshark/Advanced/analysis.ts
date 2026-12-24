import type { Subpage } from '@/types/navigation';

const Analysis: Subpage = {
  name: 'Analysis',
  subpages: [
    {
      name: 'Follow Streams & RTT',
      path: '/tools-and-testing/tools/wireshark/advanced/analysis/follow-streams-and-rtt',
    },
    {
      name: 'TLS Keys & Decryption',
      path: '/tools-and-testing/tools/wireshark/advanced/analysis/tls-keys-and-decryption',
    },
  ],
};

export default Analysis;
