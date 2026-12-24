import type { Subpage } from '@/types/navigation';

const MockExams: Subpage = {
  name: 'Mock Exams',
  subpages: [
    {
      name: 'Associate Timed Mock',
      path: '/certifications/cisco/devnet/advanced/mock-exams/associate-timed-mock',
    },
    {
      name: 'DEVCOR Timed Mock',
      path: '/certifications/cisco/devnet/advanced/mock-exams/devcor-timed-mock',
    },
  ],
};

export default MockExams;
