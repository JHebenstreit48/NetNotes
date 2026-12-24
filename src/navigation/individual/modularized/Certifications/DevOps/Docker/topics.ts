import type { Subpage } from '@/types/navigation';

const Topics: Subpage = {
  name: 'Exam Topics',
  subpages: [
    {
      name: 'Containers & Images',
      path: '/certifications/devops/docker/topics/containers',
    },
    {
      name: 'Orchestration Basics',
      path: '/certifications/devops/docker/topics/orchestration',
    },
  ],
};

export default Topics;
