import type { Subpage } from '@/types/navigation';

const Media: Subpage = {
  name: 'Media Quality',
  subpages: [
    {
      name: 'RTP & Jitter Analysis',
      path: '/voip/diagnostics/advanced/media/rtp-jitter-analysis',
    },
    {
      name: 'MOS & Packet Loss',
      path: '/voip/diagnostics/advanced/media/mos-packet-loss',
    },
  ],
};

export default Media;
