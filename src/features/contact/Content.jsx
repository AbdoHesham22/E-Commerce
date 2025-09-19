import { BsTelephone } from 'react-icons/bs';
import { FaEnvelope } from 'react-icons/fa';

function Content() {
   return (
      <>
         <div className=" max-w-[340px] flex justify-center items-center  shadow-md shadow-black/5 rounded-lg p-8">
            <div className="">
               <div
                  className="flex
               gap-4 items-center mb-6"
               >
                  <p className=" bg-brandRed w-8 h-8 flex justify-center items-center text-white rounded-full">
                     <BsTelephone />
                  </p>
                  <p className="font-medium text-black ">Call To Us</p>
               </div>

               <div className=" border-b pb-8 border-black">
                  <p className=" text-sm mb-4 ">
                     We are available 24/7, 7 days a week.
                  </p>
                  <p className=" text-sm ">Phone: +8801611112222</p>
               </div>

               <div className=" mt-8">
                  <div
                     className="flex
               gap-4 items-center mb-6"
                  >
                     <p className=" bg-brandRed w-8 h-8 flex justify-center items-center text-white rounded-full">
                        <FaEnvelope />
                     </p>
                     <p className="font-medium text-black ">Call To Us</p>
                  </div>

                  <div className=" ">
                     <p className=" text-sm mb-4 ">
                        Fill out our form and we will contact you within 24
                        hours.
                     </p>
                     <p className=" text-sm mb-4">
                        Emails: customer@exclusive.com
                     </p>
                     <p className=" text-sm ">Emails: support@exclusive.com</p>
                  </div>
               </div>
            </div>
         </div>
         <div className="h-[550px] overflow-hidden max-xs:h-[450px]  max-sm:max-w-[440px] flex items-start justify-end  shadow-lg shadow-black/5 rounded-lg p-8 max-sm:p-4 ">
            <div>
               <div className="flex justify-center max-sm:flex-col items-center gap-4 mb-8 max-sm:mt-5 mt-10">
                  <input
                     placeholder="Your Email"
                     className="bg-gray-100 py-[13px] px-[16px] max-xs:px-[4px] max-xs:py-[8px] focus:outline-none rounded"
                  />
                  <input
                     placeholder="Your Name"
                     className="bg-gray-100 py-[13px] px-[16px] focus:outline-none max-xs:px-[4px] max-xs:py-[8px] rounded"
                  />
               </div>
               <div>
                  <textarea
                     placeholder="Your Massage"
                     className="w-full bg-gray-100 py-[13px] max-sm:py-[8px] px-[16px] focus:outline-none  h-60 "
                  />
               </div>
            </div>
         </div>
      </>
   );
}

export default Content;
