import type { Subpage } from '@/types/navigation';

const SourceValidation: Subpage = {
  name: 'Source Validation',
  subpages: [
    {
      name: 'IP Source Guard',
      path: '/net-controls/advanced/source-validation/ip-source-guard',
    },
    {
      name: 'uRPF (Edge)',
      path: '/net-controls/advanced/source-validation/urpf',
    },
  ],
};

export default SourceValidation;
