import type { Subpage } from '@/types/navigation';

const ContainersAndVMs: Subpage = {
  name: 'Containers & VMs',
  subpages: [
    {
      name: 'Docker Integration',
      path: '/tools-and-testing/tools/gns3/advanced/containers-and-vms/docker-integration',
    },
    {
      name: 'QEMU/KVM Tips',
      path: '/tools-and-testing/tools/gns3/advanced/containers-and-vms/qemu-kvm-tips',
    },
  ],
};

export default ContainersAndVMs;
