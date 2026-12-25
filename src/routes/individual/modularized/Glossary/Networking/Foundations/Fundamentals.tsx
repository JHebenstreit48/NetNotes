import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CLIAndCommands = lazy(
  () => import('@/pages/mainTabs/Glossary/Networking/Foundations/Fundamentals/CLIAndCommands')
);
const NetworkBasics = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/Fundamentals/networkBasics'));
const AddressingAndSubnettingIntro = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/Fundamentals/addressingAndSubnettingIntro'));
const OSIVsTcpipModels = lazy(() => import('@/pages/mainTabs/Glossary/Networking/Foundations/Fundamentals/osiVsTcpipModels'));

const Fundamentals: RouteObject[] = [
  {
    path: '/glossary/networking/foundations/fundamentals/cli-and-commands',
    element: <CLIAndCommands />,
  },
  {
    path: '/glossary/networking/foundations/fundamentals/network-basics',
    element: <NetworkBasics />,
  },
  {
    path: '/glossary/networking/foundations/fundamentals/addressing-and-subnetting-intro',
    element: <AddressingAndSubnettingIntro />,
  },
  {
    path: '/glossary/networking/foundations/fundamentals/osi-vs-tcpip-models',
    element: <OSIVsTcpipModels />,
  },
];

export default Fundamentals;