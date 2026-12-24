import type { Subpage } from '@/types/navigation';

const CaptureAndConsole: Subpage = {
  name: 'Capture & Console',
  subpages: [
    {
      name: 'Add Wireshark/TShark (GNS3)',
      path: '/tools-and-testing/tools/gns3/basics/capture-and-console/add-wireshark-and-tshark',
    },
    {
      name: 'Console Access (Telnet/Serial/VNC)',
      path: '/tools-and-testing/tools/gns3/basics/capture-and-console/console-access-telnet-serial-vnc',
    },
  ],
};

export default CaptureAndConsole;
