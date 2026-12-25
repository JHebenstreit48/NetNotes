import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OSIVsTcpipModels = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/Fundamentals/osiVsTcpipModels';

  return (
    <>
      <PageLayout>
        <PageTitle title="OSI vs TCP/IP Models" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OSIVsTcpipModels;
