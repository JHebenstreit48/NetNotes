import type { Subpage } from '@/types/navigation';

const TLSSRTP: Subpage = {
  name: 'TLS & SRTP Security',
  subpages: [
    {
      name: 'TLS Handshake & Certificates',
      path: '/voip/diagnostics/advanced/tls-srtp/tls-handshake-certs',
    },
    {
      name: 'SRTP Troubleshooting',
      path: '/voip/diagnostics/advanced/tls-srtp/srtp-troubleshooting',
    },
  ],
};

export default TLSSRTP;
