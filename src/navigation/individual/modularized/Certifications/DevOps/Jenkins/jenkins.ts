import type { Subpage } from '@/types/navigation';

const Jenkins: Subpage = {
  name: 'Jenkins in CI/CD',
  subpages: [
    {
      name: 'Pipeline Concepts',
      path: '/certifications/devops/jenkins/pipelines',
    },
    {
      name: 'Declarative vs Scripted',
      path: '/certifications/devops/jenkins/declarative-vs-scripted',
    },
  ],
};

export default Jenkins;
