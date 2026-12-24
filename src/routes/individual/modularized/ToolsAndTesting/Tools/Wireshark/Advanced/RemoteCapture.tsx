import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RpcapSshdump = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/RemoteCapture/RpcapSshdump'));
const RingBuffersAndPerformance = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/RemoteCapture/RingBuffersAndPerformance'));

const RemoteCapture: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/advanced/remote-capture/rpcap-and-sshdump',
    element: <RpcapSshdump />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/advanced/remote-capture/ring-buffers-and-performance',
    element: <RingBuffersAndPerformance />,
  },
];

export default RemoteCapture;
