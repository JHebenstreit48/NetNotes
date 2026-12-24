import type { Subpage } from '@/types/navigation';

import MacrosTTL from '@/navigation/individual/modularized/ToolsAndTesting/Tools/TeraTerm/Advanced/macrosTTL';
import AutomationAndLaunchOptions from '@/navigation/individual/modularized/ToolsAndTesting/Tools/TeraTerm/Advanced/automationAndLaunchOptions';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    MacrosTTL,
    AutomationAndLaunchOptions,
  ],
};

export default Advanced;
