import { RouteObject } from 'react-router-dom';

import Install from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/Install';
import ImagesAndTemplates from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/ImagesAndTemplates';
import TopologyAndProjects from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/TopologyAndProjects';
import CaptureAndConsole from '@/routes/individual/modularized/ToolsAndTesting/Tools/GNS3/Basics/CaptureAndConsole';

const Basics: RouteObject[] = [
  ...Install,
  ...ImagesAndTemplates,
  ...TopologyAndProjects,
  ...CaptureAndConsole,
];

export default Basics;
