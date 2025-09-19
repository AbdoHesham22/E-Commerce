function HeaderRow() {
   return (
      <div className="flex justify-between items-center max-sm:py-4 max-sm:px-6  py-6 px-11 shadow-md shadow-black/1 rounded w-full mb-10 max-sm:text-xs">
         <div>Picture</div>
         <div>Price</div>
         <div>Quantity</div>
         <div>Subtotal</div>
         <div>Delete</div>
      </div>
   );
}

export default HeaderRow;
