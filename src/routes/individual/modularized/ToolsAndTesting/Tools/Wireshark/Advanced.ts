import { RouteObject } from 'react-router-dom';

import Analysis from '@/routes/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/Analysis';
import Customization from '@/routes/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/Customization';
import RemoteCapture from '@/routes/individual/modularized/ToolsAndTesting/Tools/Wireshark/Advanced/RemoteCapture';

const Advanced: RouteObject[] = [
  ...Analysis,
  ...Customization,
  ...RemoteCapture,
];

export default Advanced;
