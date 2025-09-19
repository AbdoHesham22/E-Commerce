import Row from '../ui/Row';
import { useNavigate } from 'react-router-dom';
import OrangeButton from '../ui/OrangeButton';
import PageWrapper from '../ui/PageWrapper';

function PageNotFound() {
   const navigate = useNavigate();

   return (
      <PageWrapper>
         <div className="mx-auto min-h-screen max-w-[1200px] flex justify-center items-center max-lg:px-3  ">
            <div className="flex justify-center items-center flex-col gap-[40px] ">
               <div className=" text-[110px] max-md:text-7xl max-xs:text-xl font-medium ">
                  404 Not Found
               </div>
               <div className=" text-base font-normal max-xs:text-xs">
                  Your visited page not found. You may go home page.
               </div>
               <OrangeButton onClick={() => navigate('/')} className=" ">
                  Back To Home
               </OrangeButton>
            </div>
         </div>
      </PageWrapper>
   );
}

export default PageNotFound;
