import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FileAndPrintServers = () => {
  const markdownFilePath = 'Networking/servers/advanced/serverRoles/fileAndPrintServers';

  return (
    <>
      <PageLayout>
        <PageTitle title="File & Print Servers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FileAndPrintServers;
