import type { Subpage } from '@/types/navigation';

import Analysis from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/analysis';
import Customization from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/customization';
import RemoteCapture from '@/navigation/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/remoteCapture';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Analysis,
    Customization,
    RemoteCapture,
  ],
};

export default Advanced;
