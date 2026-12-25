import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AddressingAndSubnettingIntro = () => {
  const markdownFilePath = 'Glossary/Networking/Foundations/Fundamentals/addressingAndSubnettingIntro';

  return (
    <>
      <PageLayout>
        <PageTitle title="Addressing & Subnetting Intro" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AddressingAndSubnettingIntro;
