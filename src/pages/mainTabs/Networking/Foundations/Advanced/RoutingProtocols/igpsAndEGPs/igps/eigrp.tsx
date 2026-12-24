import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EIGRP = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/igps/eigrp';

  return (
    <>
      <PageLayout>
        <PageTitle title="EIGRP (Cisco Proprietary)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EIGRP;
