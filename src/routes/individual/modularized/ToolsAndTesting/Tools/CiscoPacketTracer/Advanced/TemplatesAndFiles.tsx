import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CustomDevicesAndDefaults = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/TemplatesAndFiles/CustomDevicesAndDefaults'));
const ExportImport = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/TemplatesAndFiles/ExportImport'));

const TemplatesAndFiles: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/advanced/templates-and-files/custom-devices-and-defaults',
    element: <CustomDevicesAndDefaults />,
  },
  {
    path: '/tools/cisco-packet-tracer/advanced/templates-and-files/export-and-import',
    element: <ExportImport />,
  },
];

export default TemplatesAndFiles;
