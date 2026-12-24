import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DNSAndDHCPServers = () => {
  const markdownFilePath = 'Networking/servers/advanced/serverRoles/dnsAndDHCPServers';

  return (
    <>
      <PageLayout>
        <PageTitle title="DNS & DHCP Servers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DNSAndDHCPServers;
