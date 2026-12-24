import type { Subpage } from '@/types/navigation';

const Terraform: Subpage = {
  name: 'HashiCorp Terraform',
  subpages: [
    {
      name: 'Certification Overview',
      path: '/certifications/devops/terraform/overview',
    },
    {
      name: 'Exam Domains',
      path: '/certifications/devops/terraform/domains',
    },
  ],
};

export default Terraform;
