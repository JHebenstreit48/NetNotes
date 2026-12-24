import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SignalingAndStandards = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/NetworkAccess/physical/signalingAndStandards'));
const CablesAndConnectors = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/NetworkAccess/physical/cablesAndConnectors'));
const WiringStandards = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/NetworkAccess/physical/wiringStandards'));

const Physical: RouteObject[] = [
  {
    path: '/glossary/networking/tcp-ip-model/network-access/physical/signaling-and-standards',
    element: <SignalingAndStandards />,
  },
  {
    path: '/glossary/networking/tcp-ip-model/network-access/physical/cables-and-connectors',
    element: <CablesAndConnectors />,
  },
  {
    path: '/glossary/networking/tcp-ip-model/network-access/physical/wiring-standards',
    element: <WiringStandards />,
  },
];

export default Physical;
