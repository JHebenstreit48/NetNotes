import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SSHCutoverPlaybook = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Advanced/DecommissionAndMigration/SSHCutoverPlaybook'));
const MailPOP3IMAP = lazy(() => import('@/pages/mainTabs/Networking/Legacy/ProtocolsAndStatuses/Advanced/DecommissionAndMigration/MailPOP3IMAP'));

const DecommissionAndMigration: RouteObject[] = [
  {
    path: '/networking/legacy/protocols-and-statuses/basics/telnet/ssh-cutover-playbook',
    element: <SSHCutoverPlaybook />,
  },
  {
    path: '/networking/legacy/protocols-and-statuses/basics/pop3/mail-pop3-to-imap-migration',
    element: <MailPOP3IMAP />,
  },
];

export default DecommissionAndMigration;
