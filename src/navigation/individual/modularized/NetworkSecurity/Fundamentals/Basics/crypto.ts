import type { Subpage } from '@/types/navigation';

const Crypto: Subpage = {
  name: 'Crypto',
  subpages: [
    {
      name: 'Encryption Basics',
      path: '/fundamentals/basics/crypto/encryption-basics',
    },
    {
      name: 'Keys, Certificates & Trust',
      path: '/fundamentals/basics/crypto/keys-certs-trust',
    },
  ],
};

export default Crypto;
