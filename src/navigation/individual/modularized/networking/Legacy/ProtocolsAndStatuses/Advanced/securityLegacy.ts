import type { Subpage } from '@/types/navigation';

const SecurityLegacy: Subpage = {
  name: 'Security (Legacy)',
  subpages: [
    {
      name: 'Cleartext Risks',
      path: '/networking/legacy/protocols-and-statuses/advanced/security-legacy/cleartext-risks',
    },
    {
      name: 'AAA & Banners',
      path: '/networking/legacy/protocols-and-statuses/advanced/security-legacy/aaa-and-banners',
    },
  ],
};

export default SecurityLegacy;
