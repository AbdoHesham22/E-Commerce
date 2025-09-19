function CheckOutLayout({ children }) {
   return (
      <div className=" min-h-screen max-w-[1200px] max-lg:px-3 gap-5 flex justify-between max-md:flex-col max-md:items-center max-md:gap-12 mt-[140px] max-sm:mt-[40px] max-sm:p-2 mb-[70px] mx-auto">
         {children}
      </div>
   );
}

export default CheckOutLayout;
