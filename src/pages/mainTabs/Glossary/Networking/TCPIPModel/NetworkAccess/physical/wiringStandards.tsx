import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WiringStandards = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/NetworkAccess/Physical/WiringStandards';

  return (
    <>
      <PageLayout>
        <PageTitle title="Wiring Standards" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WiringStandards;
