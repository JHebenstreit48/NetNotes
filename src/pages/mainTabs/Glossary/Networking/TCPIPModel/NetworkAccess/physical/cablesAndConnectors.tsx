import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CablesAndConnectors = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/NetworkAccess/Physical/CablesAndConnectors';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cables & Connectors" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CablesAndConnectors;
