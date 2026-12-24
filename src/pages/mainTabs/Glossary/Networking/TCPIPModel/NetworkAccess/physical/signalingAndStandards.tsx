import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SignalingAndStandards = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/NetworkAccess/Physical/SignalingAndStandards';

  return (
    <>
      <PageLayout>
        <PageTitle title="Signaling & Standards" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SignalingAndStandards;
