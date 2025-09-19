import toast from 'react-hot-toast';
import OrangeButton from '../../ui/OrangeButton';
import { formatUSD } from '../../utils/helpers';

function ApplyCheckOut({ checkArr, onSubmit, isPending }) {
   const total = checkArr?.reduce(
      (acc, cur) =>
         cur.category !== 'flashSales'
            ? acc + cur.quantity * cur.price
            : acc + cur.quantity * (cur.price - cur.discount),
      0
   );

   const orders = { ...checkArr };

   return (
      <div className=" max-w-[550px] ">
         <div className=" max-w-[400px] flex flex-col gap-8">
            <div>
               {checkArr.map((item, index) => (
                  <div
                     className=" flex justify-between items-center mb-3"
                     key={index}
                  >
                     <div className=" flex items-center">
                        <img
                           src={item.img}
                           alt="Product image"
                           className=" h-10"
                        />
                        <p className=" ml-10 max-sm:ml-5 max-sm:text-sm max-sm:mr-5">
                           {item.name}
                        </p>
                     </div>
                     <span>
                        {formatUSD(
                           item.category !== 'flashSales'
                              ? item.quantity * item.price
                              : item.quantity * (item.price - item.discount)
                        )}
                     </span>
                  </div>
               ))}
            </div>

            <div className=" flex flex-col gap-4">
               <h3 className=" flex justify-between items-center pb-4 border-b ">
                  <span>Subtotal:</span>
                  <span>{formatUSD(total)}</span>
               </h3>

               <h3 className=" flex justify-between items-center pb-4 border-b">
                  <span>Shipping:</span>
                  <span>Free</span>
               </h3>

               <h3 className=" flex justify-between items-center">
                  <span>Total:</span>
                  <span>{formatUSD(total)}</span>
               </h3>
            </div>

            <div className=" flex flex-col gap-8">
               <div
                  className=" flex items-center gap-5"
                  onClick={() => toast('Not available Right now😊 :)')}
               >
                  <input
                     type="radio"
                     name="group1"
                     className=" w-5 h-5 accent-black "
                  />
                  <label className=" text-base font-normal">Bank</label>
               </div>
               <div className=" flex items-center gap-5">
                  <input
                     type="radio"
                     name="group1"
                     className=" w-5 h-5 accent-black "
                     checked
                  />
                  <label className=" text-base font-normal">
                     Cash on delivery
                  </label>
               </div>
            </div>
         </div>

         <div className=" flex justify-between  max-md:flex-col max-md:gap-3 items-center mt-8">
            <input
               placeholder="Coupon Code"
               className=" max-md:w-full px-10 py-4 rounded focus:outline-none border border-black max-lg:px-1 "
            />
            <OrangeButton styles={'max-md:w-full'}>Apply Coupon</OrangeButton>
         </div>
         <OrangeButton
            styles={'mt-8 max-md:w-full'}
            onClick={onSubmit}
            disabled={isPending}
         >
            Place Order
         </OrangeButton>
      </div>
   );
}

export default ApplyCheckOut;
