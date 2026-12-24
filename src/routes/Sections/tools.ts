import { RouteObject } from "react-router-dom";

import CiscoPacketTracer from '@/routes/individual/FullRoutes/ToolsAndTesting/Tools/ciscoPacketTracer';

import Wireshark from '@/routes/individual/FullRoutes/ToolsAndTesting/Tools/wireshark';
import PuTTy from '@/routes/individual/FullRoutes/ToolsAndTesting/Tools/putty';
import GNS3 from '@/routes/individual/FullRoutes/ToolsAndTesting/Tools/gns3';

const tools: RouteObject[] = [
  ...CiscoPacketTracer,

  ...Wireshark,
  ...PuTTy,
  ...GNS3,
];

export default tools;