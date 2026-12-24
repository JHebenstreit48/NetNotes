import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Basics = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Internet/Basics'));
const Addressing = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Internet/Addressing'));
const QoSAndFragmentation = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Internet/qosAndFragmentation'));
const Commands = lazy(() => import('@/pages/mainTabs/Glossary/Networking/TCPIPModel/Internet/commands'));

const Internet: RouteObject[] = [
  {
    path: '/glossary/networking/tcp-ip-model/internet/basics',
    element: <Basics />,
  },
  {
    path: '/glossary/networking/tcp-ip-model/internet/addressing',
    element: <Addressing />,
  },
  {
    path: '/glossary/networking/tcp-ip-model/internet/nat-and-pat',
  },
  {
    path: '/glossary/networking/tcp-ip-model/internet/qos-and-fragmentation',
    element: <QoSAndFragmentation />,
  },
  {
    path: '/glossary/networking/tcp-ip-model/internet/commands',
    element: <Commands />,
  }
];

export default Internet;