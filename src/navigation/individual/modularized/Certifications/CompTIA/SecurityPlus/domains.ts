import type { Subpage } from '@/types/navigation';

const Domains: Subpage = {
  name: 'Exam Domains',
  subpages: [
    {
      name: 'Threats, Attacks & Vulnerabilities',
      path: '/certifications/comptia/securityplus/domains/threats',
    },
    {
      name: 'Identity & Access Management',
      path: '/certifications/comptia/securityplus/domains/iam',
    },
  ],
};

export default Domains;
