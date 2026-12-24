import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ClientServerModel = () => {
  const markdownFilePath = 'Networking/servers/basics/fundamentals/clientServerModel';

  return (
    <>
      <PageLayout>
        <PageTitle title="Client-Server Model" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ClientServerModel;
