import type { Subpage } from '@/types/navigation';

const MockExams: Subpage = {
  name: 'Mock Exams',
  subpages: [
    {
      name: 'Timed Mock',
      path: '/certifications/cisco/ccnp/advanced/mock-exams/timed-mock',
    },
    {
      name: 'Review & Analytics',
      path: '/certifications/cisco/ccnp/advanced/mock-exams/review-and-analytics',
    },
  ],
};

export default MockExams;
