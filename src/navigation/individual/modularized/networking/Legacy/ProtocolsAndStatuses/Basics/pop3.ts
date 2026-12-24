import type { Subpage } from '@/types/navigation';

const POP3: Subpage = {
  name: 'POP3',
  subpages: [
    {
      name: 'Introduction',
      path: '/networking/legacy/protocols-and-statuses/basics/pop3/introduction',
    },
    {
      name: 'POP3 vs IMAP',
      path: '/networking/legacy/protocols-and-statuses/basics/pop3/pop3-vs-imap',
    },
    {
      name: 'Mail: POP3→IMAP Migration',
      path: '/networking/legacy/protocols-and-statuses/basics/pop3/mail-pop3-to-imap-migration',
    },
  ],
};

export default POP3;
