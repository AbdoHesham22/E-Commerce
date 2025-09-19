import InfoCard from './InfoCard';
import InfoCardHeader from './InfoCardHeader';

function NewArrival() {
   return (
      <>
         <InfoCard text="Featured" full={true}>
            <InfoCardHeader>New Arrival</InfoCardHeader>
         </InfoCard>

         <div className="mt-[60px] flex gap-7 max-sm:flex-col-reverse">
            <figure>
               <img
                  src="frame1.png"
                  alt="New Arrival Photo"
                  className=" h-full w-full object-cover"
               />
            </figure>

            <div className=" flex flex-col gap-7">
               <figure>
                  <img
                     src="frame2.png"
                     alt="New Arrival Photo"
                     className="  block h-full w-full object-cover"
                  />
               </figure>

               <div className=" flex gap-7 max-sm:justify-between">
                  <figure>
                     <img
                        src="frame3.png"
                        alt="New Arrival Photo"
                        className="  block h-full w-full object-cover "
                     />
                  </figure>

                  <figure>
                     <img
                        src="frame4.png"
                        alt="New Arrival Photo"
                        className="block h-full w-full object-cover "
                     />
                  </figure>
               </div>
            </div>
         </div>
      </>
   );
}

export default NewArrival;
