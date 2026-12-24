import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PacketBytesTree = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/ViewsAndTools/PacketBytesTree'));
const IOGraphsAndStats = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/ViewsAndTools/IOGraphsAndStats'));

const ViewsAndTools: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/basics/views-and-tools/packet-bytes-tree',
    element: <PacketBytesTree />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/basics/views-and-tools/io-graphs-and-stats',
    element: <IOGraphsAndStats />,
  },
];

export default ViewsAndTools;
