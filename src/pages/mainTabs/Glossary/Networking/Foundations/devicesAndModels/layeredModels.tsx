import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LayeredModels = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/devicesAndModels/layeredModels';

  return (
    <>
      <PageLayout>
        <PageTitle title="Layered Models" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LayeredModels;
