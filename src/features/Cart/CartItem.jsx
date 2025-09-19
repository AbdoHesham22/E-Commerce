import { useState } from 'react';
import { formatUSD } from '../../utils/helpers';
import { FaCaretDown, FaCaretUp, FaTrash } from 'react-icons/fa';
import useDeleteItem from '../Home/useDeleteItem';
import { useUser } from '../../authentication/AuthContext';

function CartItem({ item, decreaseQty, increaseQty }) {
   const { price, img, id, firebaseCardId, quantity, category, discount } =
      item;
   const { user } = useUser();
   const { deleteCartItem, isPending } = useDeleteItem();
   const userId = user?.uid;

   function deleteProduct() {
      deleteCartItem({ userId, firebaseCardId });
   }

   return (
      <div className="flex justify-between items-center  py-6 px-11 max-sm:py-4 max-sm:px-6 shadow-md shadow-black/1 rounded w-full mb-10 last:mb-0 ">
         <img src={img} alt="product item" className=" h-10" />
         <div className=" max-sm:text-sm">
            {formatUSD(category !== 'flashSales' ? price : price - discount)}
         </div>
         <div className="flex justify-between items-center gap-4 border w-[90px] px-4 py-2 rounded-[6px] border-black max-sm:px-2 max-sm:py-1">
            <div className="w-1/2">
               {quantity < 10 ? `0${quantity}` : quantity}
            </div>
            <div>
               <FaCaretUp
                  className="  cursor-pointer mb-[6px]"
                  onClick={() => increaseQty(id, category)}
               />
               <FaCaretDown
                  className="  cursor-pointer "
                  onClick={() => decreaseQty(id, category)}
               />
            </div>
         </div>
         <div className=" max-sm:text-sm w-20">
            {formatUSD(
               category !== 'flashSales'
                  ? quantity * price
                  : quantity * (price - discount)
            )}
         </div>
         <FaTrash
            className=" cursor-pointer text-stone-500"
            onClick={deleteProduct}
         />
      </div>
   );
}

export default CartItem;
