import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FollowStreamsAndRTT = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/Analysis/FollowStreamsAndRTT'));
const TLSKeysAndDecryption = lazy(() => import('@/pages/mainTabs/ToolsAndTesting/Tools/Wireshark/Advanced/Analysis/TLSKeysAndDecryption'));

const Analysis: RouteObject[] = [
  {
    path: '/tools-and-testing/tools/wireshark/advanced/analysis/follow-streams-and-rtt',
    element: <FollowStreamsAndRTT />,
  },
  {
    path: '/tools-and-testing/tools/wireshark/advanced/analysis/tls-keys-and-decryption',
    element: <TLSKeysAndDecryption />,
  },
];

export default Analysis;
