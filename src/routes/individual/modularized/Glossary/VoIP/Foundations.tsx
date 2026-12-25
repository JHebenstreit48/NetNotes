import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CoreProtocols = lazy(
  () => import('@/pages/mainTabs/Glossary/Networking/Switching/HostsAndPorts')
);
const CallComponentsAndTerminology = lazy(() => import('@/pages/mainTabs/Glossary/voip/foundations/callComponentsAndTerminology'));

const Foundations: RouteObject[] = [
  {
    path: '/glossary/voip/foundations/core-protocols',
    element: <CoreProtocols />,
  },
  {
    path: '/glossary/voip/foundations/call-components-and-terminology',
    element: <CallComponentsAndTerminology />,
  },
];

export default Foundations;