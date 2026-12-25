import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RoutingBasics = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/Routers/routingBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Routing Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RoutingBasics;
