import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PaletteAndModules = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/DevicesAndCabling/PaletteAndModules'));
const CablingAndConsole = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Basics/DevicesAndCabling/CablingAndConsole'));

const DevicesAndCabling: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/basics/devices-and-cabling/palette-and-modules',
    element: <PaletteAndModules />,
  },
  {
    path: '/tools/cisco-packet-tracer/basics/devices-and-cabling/cabling-and-console',
    element: <CablingAndConsole />,
  },
];

export default DevicesAndCabling;
