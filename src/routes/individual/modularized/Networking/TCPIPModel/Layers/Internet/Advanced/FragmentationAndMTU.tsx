import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IPv4DFMFAndReassembly = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Layers/Internet/Advanced/FragmentationAndMTU/IPv4DFMFAndReassembly'));
const PathMTUDiscovery = lazy(() => import('@/pages/mainTabs/Networking/TCPIPModel/Layers/Internet/Advanced/FragmentationAndMTU/PathMTUDiscovery'));

const FragmentationAndMTU: RouteObject[] = [
  {
    path: '/networking/tcp-ip-model/layers/internet/advanced/fragmentation-and-mtu/ipv4-df-mf-and-reassembly',
    element: <IPv4DFMFAndReassembly />,
  },
  {
    path: '/networking/tcp-ip-model/layers/internet/advanced/fragmentation-and-mtu/path-mtu-discovery',
    element: <PathMTUDiscovery />,
  },
];

export default FragmentationAndMTU;
