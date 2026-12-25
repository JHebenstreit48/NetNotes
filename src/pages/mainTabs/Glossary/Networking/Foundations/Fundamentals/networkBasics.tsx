import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NetworkBasics = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/Fundamentals/networkBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Network Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NetworkBasics;
