import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DisplayFilters = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/Filters/Display'));
const CaptureFilters = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Basics/Filters/Capture'));

const Filters: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/basics/filters/display',
    element: <DisplayFilters />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/basics/filters/capture',
    element: <CaptureFilters />,
  },
];

export default Filters;
