import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ProtocolInspectors = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/SimulationAnalysis/ProtocolInspectors'));
const EventWorkflows = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/CiscoPacketTracer/Advanced/SimulationAnalysis/EventWorkflows'));

const SimulationAnalysis: RouteObject[] = [
  {
    path: '/tools/cisco-packet-tracer/advanced/simulation-analysis/protocol-inspectors',
    element: <ProtocolInspectors />,
  },
  {
    path: '/tools/cisco-packet-tracer/advanced/simulation-analysis/event-workflows',
    element: <EventWorkflows />,
  },
];

export default SimulationAnalysis;
