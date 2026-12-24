import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Basics/fundamentals';
import Filters from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Basics/filters';
import ViewsAndTools from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Basics/viewsAndTools';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Filters,
    ViewsAndTools,
  ],
};

export default Basics;
