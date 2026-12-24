import type { Subpage } from '@/types/navigation';

const Domains: Subpage = {
  name: 'Exam Domains',
  subpages: [
    {
      name: 'Networking Concepts',
      path: '/certifications/comptia/networkplus/domains/concepts',
    },
    {
      name: 'Infrastructure & Operations',
      path: '/certifications/comptia/networkplus/domains/infrastructure',
    },
  ],
};

export default Domains;
