function ProductImages({ img }) {
   return (
      <div className="flex gap-[30px] max-lg:gap-10 max-sm:gap-3 max-xs:flex-col-reverse max-xs:items-center">
         <div className="flex items-center justify-between flex-col max-xs:hidden">
            <div className="bg-gray-100 flex justify-center items-center w-[160px] h-[138px] max-lg:w-[120px] max-lg:h-[100px] max-sm:h-[80px] max-sm:w-[100px] rounded ">
               <img
                  src={img}
                  alt="product image"
                  className="h-[80px] max-lg:h-[50px]"
               />
            </div>
            <div className="bg-gray-100 flex justify-center items-center w-[160px] h-[138px] rounded max-lg:w-[120px] max-lg:h-[100px] max-sm:h-[80px] max-sm:w-[100px]">
               <img
                  src={img}
                  alt="product image"
                  className="h-[80px] max-lg:h-[50px]"
               />
            </div>
            <div className="max-sm:h-[80px] max-sm:w-[100px] bg-gray-100 flex justify-center items-center w-[160px] h-[138px] rounded max-lg:w-[120px] max-lg:h-[100px]">
               <img
                  src={img}
                  alt="product image"
                  className="h-[80px] max-lg:h-[50px]"
               />
            </div>
            <div className="max-sm:h-[80px] max-sm:w-[100px] bg-gray-100 flex justify-center items-center w-[160px] h-[138px] rounded max-lg:w-[120px] max-lg:h-[100px]">
               <img
                  src={img}
                  alt="product image"
                  className="h-[80px] max-lg:h-[50px]"
               />
            </div>
         </div>
         <div className="h-[600px] w-[500px] bg-gray-100 flex justify-center items-center rounded max-lg:w-[350px] max-lg:h-full max-sm:h-[350px]  max-md:w-[250px]">
            <img
               src={img}
               alt="product image"
               className="h-[300px] max-lg:h-[200px] max-md:h-[150px]"
            />
         </div>
      </div>
   );
}

export default ProductImages;
