import { FaEnvelope } from 'react-icons/fa';
import Row from '../ui/Row';
import { BsTelephone } from 'react-icons/bs';
import PageWrapper from '../ui/PageWrapper';
import Content from '../features/contact/Content';

function Contact() {
   return (
      <PageWrapper>
         <Row
            styles={
               'flex justify-between items-center max-w-[1550px] ml-auto mt-[140px] max-sm:mt-[40px] max-md:flex-col max-lg:px-3 max-md:gap-14 max-md:mb-16'
            }
         >
            <Content />
         </Row>
      </PageWrapper>
   );
}

export default Contact;
