import OurStory from '../features/About/OurStory';
import SiteStats from '../features/About/SiteStats';
import Row from '../ui/Row';
import Informations from '../features/Home/Informations';
import PageWrapper from '../ui/PageWrapper';

function About() {
   return (
      <PageWrapper>
         <Row
            styles={
               'flex justify-between items-center max-w-[1550px] ml-auto mt-[140px] max-sm:mt-[40px] max-xl:flex-col max-xl:gap-10 max-lg:p-3'
            }
         >
            <OurStory />
         </Row>

         <Row styles={'mt-[140px] '}>
            <SiteStats />
         </Row>

         <Row styles={'mt-[140px] mb-[140px]'}>
            <Informations />
         </Row>
      </PageWrapper>
   );
}

export default About;
