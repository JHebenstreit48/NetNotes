import type { Subpage } from '@/types/navigation';

import Models from '@/navigation/individual/modularized/NetworkSecurity/Fundamentals/Advanced/models';
import RiskPolicy from '@/navigation/individual/modularized/NetworkSecurity/Fundamentals/Advanced/riskPolicy';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Models,
    RiskPolicy,
  ],
};

export default Advanced;
