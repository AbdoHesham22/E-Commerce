function Empty({ name, styles, order }) {
   return (
      <div
         className={` text-[44px] max-lg:px-3 max-sm:text-lg font-bold tracking-wide text-black  h-full flex justify-between items-center max-w-[1200px] mx-auto`}
      >
         <h1 className="bg-gray-100  p-5 w-full text-center">
            {order ? order : ` Add something to Your ${name} :) 😊 .`}
         </h1>
      </div>
   );
}

export default Empty;
