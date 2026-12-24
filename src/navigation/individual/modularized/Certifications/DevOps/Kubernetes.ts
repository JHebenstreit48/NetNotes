import type { Subpage } from '@/types/navigation';

import CKA from '@/navigation/individual/modularized/Certifications/DevOps/Kubernetes/cka';
import CKAD from '@/navigation/individual/modularized/Certifications/DevOps/Kubernetes/ckad';

const KubernetesNavigation: Subpage = {
  name: 'Kubernetes',
  subpages: [
    CKA,
    CKAD,
  ],
};

export default KubernetesNavigation;
