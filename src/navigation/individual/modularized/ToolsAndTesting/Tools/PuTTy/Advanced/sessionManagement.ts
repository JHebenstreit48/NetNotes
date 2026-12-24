import type { Subpage } from '@/types/navigation';

const SessionManagement: Subpage = {
  name: 'Session Management',
  subpages: [
    {
      name: 'Scrollback & Terminal Settings',
      path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/session-management/scrollback-and-terminal-settings',
    },
    {
      name: 'Event Log',
      path: '/tools-and-testing/tools/terminal-emulators/putty/advanced/session-management/event-log',
    },
  ],
};

export default SessionManagement;
