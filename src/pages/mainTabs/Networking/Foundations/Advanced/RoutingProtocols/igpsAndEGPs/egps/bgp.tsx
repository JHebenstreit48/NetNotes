import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BGP = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/egps/bgp';

  return (
    <>
      <PageLayout>
        <PageTitle title="BGP" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BGP;
