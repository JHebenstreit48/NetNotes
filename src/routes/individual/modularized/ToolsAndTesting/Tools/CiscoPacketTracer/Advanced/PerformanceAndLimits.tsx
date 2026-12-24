import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ScaleAndResources = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/PerformanceAndLimits/ScaleAndResources'));
const VersionCompatibility = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/PerformanceAndLimits/VersionCompatibility'));

const PerformanceAndLimits: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/advanced/performance-and-limits/scale-and-resources',
    element: <ScaleAndResources />,
  },
  {
    path: '/tools/cisco-packet-tracer/advanced/performance-and-limits/version-compatibility',
    element: <VersionCompatibility />,
  },
];

export default PerformanceAndLimits;
