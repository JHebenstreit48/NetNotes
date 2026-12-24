import type { Subpage } from '@/types/navigation';

const Overview: Subpage = {
  name: 'Overview',
  subpages: [
    {
      name: 'What is the DCA?',
      path: '/certifications/devops/docker/overview',
    },
    {
      name: 'Exam Format & Requirements',
      path: '/certifications/devops/docker/exam-format',
    },
  ],
};

export default Overview;
