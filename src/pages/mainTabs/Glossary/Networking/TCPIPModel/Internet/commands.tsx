import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Commands = () => {
  const markdownFilePath = 'Glossary/Networking/TCPIPModel/Internet/Commands';

  return (
    <>
      <PageLayout>
        <PageTitle title="Commands" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Commands;
