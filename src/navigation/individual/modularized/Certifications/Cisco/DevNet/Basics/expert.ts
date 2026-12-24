import type { Subpage } from '@/types/navigation';

const Expert: Subpage = {
  name: 'Expert (DevNet Expert)',
  subpages: [
    {
      name: 'Exam Overview',
      path: '/certifications/cisco/devnet/basics/expert/exam-overview',
    },
    {
      name: 'Lab Blueprint',
      path: '/certifications/cisco/devnet/basics/expert/lab-blueprint',
    },
  ],
};

export default Expert;
