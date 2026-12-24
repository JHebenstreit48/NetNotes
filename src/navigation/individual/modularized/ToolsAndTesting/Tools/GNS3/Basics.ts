import type { Subpage } from '@/types/navigation';

import Install from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/install';
import ImagesAndTemplates from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/imagesAndTemplates';
import TopologyAndProjects from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/topologyAndProjects';
import CaptureAndConsole from '@/navigation/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/captureAndConsole';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Install,
    ImagesAndTemplates,
    TopologyAndProjects,
    CaptureAndConsole,
  ],
};

export default Basics;
