import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ColumnsAndColoring = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/Customization/ColumnsAndColoring'));
const ExtcapAndTShark = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/Customization/ExtcapAndTShark'));

const Customization: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/advanced/customization/columns-and-coloring',
    element: <ColumnsAndColoring />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/advanced/customization/extcap-and-tshark',
    element: <ExtcapAndTShark />,
  },
];

export default Customization;
