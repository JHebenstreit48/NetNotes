import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LogicalVsPhysical = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/WorkspaceAndViews/LogicalVsPhysical'));
const DeviceConfigTabs = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/WorkspaceAndViews/DeviceConfigTabs'));

const WorkspaceAndViews: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/basics/workspace-and-views/logical-vs-physical',
    element: <LogicalVsPhysical />,
  },
  {
    path: '/tools/cisco-packet-tracer/basics/workspace-and-views/device-config-tabs',
    element: <DeviceConfigTabs />,
  },
];

export default WorkspaceAndViews;
