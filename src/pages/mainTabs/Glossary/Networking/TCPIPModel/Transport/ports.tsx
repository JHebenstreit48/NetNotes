import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Ports = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/Transport/ports';

  return (
    <>
      <PageLayout>
        <PageTitle title="Ports (Ephemeral & Well-Known)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Ports;
