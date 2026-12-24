import type { Subpage } from '@/types/navigation';

const MockExams: Subpage = {
  name: 'Mock Exams',
  subpages: [
    {
      name: 'Timed (120 min)',
      path: '/certifications/cisco/ccna/advanced/mock-exams/timed-120-min',
    },
    {
      name: 'Review & Analytics',
      path: '/certifications/cisco/ccna/advanced/mock-exams/review-and-analytics',
    },
  ],
};

export default MockExams;
