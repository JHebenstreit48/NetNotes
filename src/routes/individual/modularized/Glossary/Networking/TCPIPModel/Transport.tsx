import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Basics = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Transport/Basics'));
const TCPVsUDP = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Transport/tcpVsUDP'));
const Ports = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Transport/ports'));

const Transport: RouteObject[] = [
    {
        path: '/glossary/networking/tcp-ip-model/transport/basics',
        element: <Basics />,
    },
    {
        path: '/glossary/networking/tcp-ip-model/transport/tcp-vs-udp',
        element: <TCPVsUDP />,
    },
    {
        path: '/glossary/networking/tcp-ip-model/transport/ports',
        element: <Ports />,
    },
];

export default Transport;