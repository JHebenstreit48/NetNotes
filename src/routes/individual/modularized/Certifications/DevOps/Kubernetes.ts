import { RouteObject } from 'react-router-dom';

import CKAKubernetesAdministrator from '@/routes/individual/modularized/Certifications/DevOps/Kubernetes/CKAKubernetesAdministrator';
import CKADAppDeveloper from '@/routes/individual/modularized/Certifications/DevOps/Kubernetes/CKADAppDeveloper';

const Kubernetes: RouteObject[] = [
  ...CKAKubernetesAdministrator,
  ...CKADAppDeveloper,
];

export default Kubernetes;
