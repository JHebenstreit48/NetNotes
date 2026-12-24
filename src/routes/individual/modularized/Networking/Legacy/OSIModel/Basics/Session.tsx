import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DialogAndTokens = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/Session/DialogAndTokens'));
const SyncAndRecovery = lazy(() => import('@/pages/mainTabs/Networking/Legacy/OSIModel/Basics/Session/SyncAndRecovery'));

const Session: RouteObject[] = [
  {
    path: '/networking/legacy/osi-model/basics/session/dialog-and-tokens',
    element: <DialogAndTokens />,
  },
  {
    path: '/networking/legacy/osi-model/basics/session/sync-and-recovery',
    element: <SyncAndRecovery />,
  },
];

export default Session;
