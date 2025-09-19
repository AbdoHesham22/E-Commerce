function SaleHeader() {
   //grid-cols-[1fr_1fr_1fr]
   return (
      <div className="  bg-black text-center   py-[12px]  flex justify-center items-center max-md:hidden">
         <div className=" flex justify-center items-center max-w-[1200px]  ">
            <div></div>
            <p className="text-sm text-white font-normal  tracking-wider opacity-85">
               Summer Sale For All Swim Suits And Free Express Delivery - OFF
               50%!
               <span className="underline text-sm ml-2  font-semibold">
                  ShopNow
               </span>
            </p>
         </div>
      </div>
   );
}

export default SaleHeader;
