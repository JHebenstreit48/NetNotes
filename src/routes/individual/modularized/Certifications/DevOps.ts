import { RouteObject } from 'react-router-dom';

import AzureDevOps from '@/routes/individual/modularized/Certifications/DevOps/AzureDevOps';
import TerraformAssociate from '@/routes/individual/modularized/Certifications/DevOps/TerraformAssociate';
import Docker from '@/routes/individual/modularized/Certifications/DevOps/Docker';
import Kubernetes from '@/routes/individual/modularized/Certifications/DevOps/Kubernetes';
import Jenkins from '@/routes/individual/modularized/Certifications/DevOps/Jenkins';

const DevOps: RouteObject[] = [
  ...AzureDevOps,
  ...TerraformAssociate,
  ...Docker,
  ...Kubernetes,
  ...Jenkins,
];

export default DevOps;
