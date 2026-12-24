import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StartupConfigs = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/GNS3/Advanced/AutomationAndAPIs/StartupConfigs'));
const GNS3RESTAPI = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/GNS3/Advanced/AutomationAndAPIs/GNS3RESTAPI'));

const AutomationAndAPIs: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/gns3/advanced/automation-and-apis/startup-configs',
    element: <StartupConfigs />,
  },
  {
    path: '/tools-and-testing/tools/gns3/advanced/automation-and-apis/gns3-rest-api',
    element: <GNS3RESTAPI />,
  },
];

export default AutomationAndAPIs;
