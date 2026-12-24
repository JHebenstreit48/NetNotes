import type { Subpage } from '@/types/navigation';

const SIEM: Subpage = {
  name: 'SIEM Integration',
  subpages: [
    {
      name: 'Normalization & Parsing',
      path: '/mgmt/advanced/siem/normalization-parsing',
    },
    {
      name: 'Alerting & Escalation',
      path: '/mgmt/advanced/siem/alerting-escalation',
    },
  ],
};

export default SIEM;
