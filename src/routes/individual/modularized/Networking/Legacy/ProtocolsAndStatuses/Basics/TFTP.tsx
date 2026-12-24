import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/TFTP/Introduction'));
const UseCasesAndLimits = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Basics/TFTP/UseCasesAndLimits'));

const TFTP: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/tftp/introduction',
    element: <Introduction />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/tftp/use-cases-and-limits',
    element: <UseCasesAndLimits />,
  },
];

export default TFTP;
