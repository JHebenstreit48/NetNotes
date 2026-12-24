import type { Subpage } from '@/types/navigation';

import Terraform from '@/navigation/individual/modularized/Certifications/DevOps/Terraform/terraform';

const TerraformNavigation: Subpage = {
  name: 'Terraform Associate',
  subpages: [
    Terraform,
  ],
};

export default TerraformNavigation;
