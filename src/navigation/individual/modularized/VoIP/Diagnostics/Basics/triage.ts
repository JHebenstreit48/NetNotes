import type { Subpage } from '@/types/navigation';

const Triage: Subpage = {
  name: 'Triage Workflow',
  subpages: [
    {
      name: 'Fast Triage Checklist',
      path: '/voip/diagnostics/basics/triage/fast-checklist',
    },
    {
      name: 'What to Capture and When',
      path: '/voip/diagnostics/basics/triage/what-to-capture',
    },
  ],
};

export default Triage;
