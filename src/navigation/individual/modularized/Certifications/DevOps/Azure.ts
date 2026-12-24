import type { Subpage } from '@/types/navigation';

import AZ400 from '@/navigation/individual/modularized/Certifications/DevOps/Azure/az400';

const AzureDevOpsNavigation: Subpage = {
  name: 'Azure DevOps',
  subpages: [
    AZ400,
  ],
};

export default AzureDevOpsNavigation;
