import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OSPF = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/igps/ospf';

  return (
    <>
      <PageLayout>
        <PageTitle title="OSPF" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OSPF;
