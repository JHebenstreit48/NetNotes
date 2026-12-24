import { RouteObject } from 'react-router-dom';

import SessionManagement from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/advanced/sessionManagement';
import SecurityAndSpecialCommands from '@/routes/individual/modularized/ToolsAndTesting/Tools/putty/advanced/securityAndSpecialCommands';

const Advanced: RouteObject[] = [
  ...SessionManagement,
  ...SecurityAndSpecialCommands,
];

export default Advanced;
