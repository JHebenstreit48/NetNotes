import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MetricsAndDecisionMaking = () => {
  const markdownFilePath = 'Networking/Foundations/Advanced/RoutingProtocols/StaticAndDynamic/Dynamic/MetricsAndDecisionMaking';

  return (
    <>
      <PageLayout>
        <PageTitle title="Metrics & Decision Making" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MetricsAndDecisionMaking;
