import type { Subpage } from '@/types/navigation';

const TFTP: Subpage = {
  name: 'TFTP',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/legacy/protocols-and-statuses/basics/tftp/introduction',
    },
    {
      name: 'Use Cases & Limits',
      path: '/networking/legacy/protocols-and-statuses/basics/tftp/use-cases-and-limits',
    },
  ],
};

export default TFTP;
