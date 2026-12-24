import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PolicyAndPathSelection = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/RoutingProtocols/igpsAndEGPs/egps/policyAndPathSelection';

  return (
    <>
      <PageLayout>
        <PageTitle title="Policy & Path Selection" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PolicyAndPathSelection;
