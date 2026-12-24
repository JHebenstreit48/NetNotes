import type { Subpage } from '@/types/navigation';

import SourceValidation from '@/navigation/individual/modularized/NetworkSecurity/NetworkControls/Advanced/sourceValidation';
import Eight021XOverview from '@/navigation/individual/modularized/NetworkSecurity/NetworkControls/Advanced/eight021XOverview';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SourceValidation,
    Eight021XOverview,
  ],
};

export default Advanced;
