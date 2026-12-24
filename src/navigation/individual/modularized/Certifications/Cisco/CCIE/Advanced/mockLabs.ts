import type { Subpage } from '@/types/navigation';

const MockLabs: Subpage = {
  name: 'Mock Labs',
  subpages: [
    {
      name: 'Timed Mock',
      path: '/certifications/cisco/ccie/advanced/mock-labs/timed-mock',
    },
    {
      name: 'Task Review & Notes',
      path: '/certifications/cisco/ccie/advanced/mock-labs/task-review-and-notes',
    },
  ],
};

export default MockLabs;
