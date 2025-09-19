function SideBar() {
   return (
      <>
         <aside className="border-r-2 border-black border-opacity-15  h-full pr-4 font-poppines pt-[40px] w-[217px] max-lg:w-[200px] max-md:hidden">
            <div className="flex flex-col gap-4 max-lg:gap-2">
               <div className="text-base flex items-center cursor-pointer max-lg:text-sm">
                  <div>Woman’s Fashion</div>{' '}
                  <div className="ml-auto ">
                     <svg
                        className=" max-lg:w-5 max-lg:h-5"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                     >
                        <path
                           d="M12.95 11.636L8 6.68597L9.414 5.27197L15.778 11.636L9.414 18L8 16.586L12.95 11.636Z"
                           fill="black"
                        />
                     </svg>
                  </div>
               </div>

               <div className="text-base flex items-center cursor-pointer max-lg:text-sm">
                  <div>Men’s Fashion</div>{' '}
                  <div className="ml-auto">
                     <svg
                        className="max-lg:w-5 max-lg:h-5"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                     >
                        <path
                           d="M12.95 11.636L8 6.68597L9.414 5.27197L15.778 11.636L9.414 18L8 16.586L12.95 11.636Z"
                           fill="black"
                        />
                     </svg>
                  </div>
               </div>

               <div className="text-base cursor-pointer max-lg:text-sm">
                  Electronics
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm">
                  Home & Lifestyle
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm">
                  Medicine
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm">
                  Sports & Outdoor
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm">
                  Baby’s & Toys
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm ">
                  Groceries & Pets
               </div>
               <div className="text-base cursor-pointer max-lg:text-sm">
                  Health & Beauty
               </div>
            </div>
         </aside>
         <img
            src="frame.png"
            className="h-[344px] mt-10 max-lg:h-[280px] max-md:mt-3 max-md:h-auto"
         />
      </>
   );
}

export default SideBar;
