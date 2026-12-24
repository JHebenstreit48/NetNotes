import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QoSAndFragmentation = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/Internet/QoSAndFragmentation';

  return (
    <>
      <PageLayout>
        <PageTitle title="QoS & Fragmentation" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QoSAndFragmentation;
