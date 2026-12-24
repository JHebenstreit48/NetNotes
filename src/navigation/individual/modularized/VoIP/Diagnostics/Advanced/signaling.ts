import type { Subpage } from '@/types/navigation';

const Signaling: Subpage = {
  name: 'Signaling',
  subpages: [
    {
      name: 'sngrep — Call Flows',
      path: '/voip/diagnostics/advanced/signaling/sngrep-callflows',
    },
    {
      name: 'Wireshark — SIP/SDP Filters',
      path: '/voip/diagnostics/advanced/signaling/wireshark-sip-sdp',
    },
  ],
};

export default Signaling;
