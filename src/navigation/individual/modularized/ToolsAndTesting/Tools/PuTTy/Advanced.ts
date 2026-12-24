import type { Subpage } from '@/types/navigation';

import SessionManagement from '@/navigation/individual/modularized/ToolsAndTesting/Tools/PuTTy/Advanced/sessionManagement';
import SecurityAndSpecialCommands from '@/navigation/individual/modularized/ToolsAndTesting/Tools/PuTTy/Advanced/securityAndSpecialCommands';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SessionManagement,
    SecurityAndSpecialCommands,
  ],
};

export default Advanced;
