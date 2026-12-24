import type { Subpage } from '@/types/navigation';

import AzureDevOps from '@/navigation/individual/modularized/Certifications/DevOps/Azure';
import Terraform from '@/navigation/individual/modularized/Certifications/DevOps/Terraform';
import Docker from '@/navigation/individual/modularized/Certifications/DevOps/Docker';
import Kubernetes from '@/navigation/individual/modularized/Certifications/DevOps/Kubernetes';
import Jenkins from '@/navigation/individual/modularized/Certifications/DevOps/Jenkins';

const DevOps: Subpage = {
  name: 'DevOps',
  subpages: [
    AzureDevOps,
    Terraform,
    Docker,
    Kubernetes,
    Jenkins,
  ],
};

export default DevOps;
