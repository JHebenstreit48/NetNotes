import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ServerComponents = () => {
  const markdownFilePath = 'Networking/servers/basics/hardwareAndFormFactors/serverComponents';

  return (
    <>
      <PageLayout>
        <PageTitle title="Server Components" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ServerComponents;
