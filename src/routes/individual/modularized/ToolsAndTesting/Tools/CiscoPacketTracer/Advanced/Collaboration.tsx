import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MultiuserLinks = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/Collaboration/MultiuserLinks'));
const SharedProjects = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/Collaboration/SharedProjects'));

const Collaboration: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/advanced/collaboration/multiuser-links',
    element: <MultiuserLinks />,
  },
  {
    path: '/tools/cisco-packet-tracer/advanced/collaboration/shared-projects',
    element: <SharedProjects />,
  },
];

export default Collaboration;
