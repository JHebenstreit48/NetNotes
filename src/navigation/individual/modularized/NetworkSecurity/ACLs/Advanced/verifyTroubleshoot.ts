import type { Subpage } from '@/types/navigation';

const VerifyTroubleshoot: Subpage = {
  name: 'Verify & Troubleshoot',
  subpages: [
    {
      name: 'show access-lists',
      path: '/acls/advanced/verify-troubleshoot/show-access-lists',
    },
    {
      name: 'show run / interface',
      path: '/acls/advanced/verify-troubleshoot/show-run-interface',
    },
    {
      name: 'ping & traceroute',
      path: '/acls/advanced/verify-troubleshoot/ping-traceroute',
    },
    {
      name: 'Common Mistakes',
      path: '/acls/advanced/verify-troubleshoot/common-mistakes',
    },
  ],
};

export default VerifyTroubleshoot;
