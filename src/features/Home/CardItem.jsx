import { useState } from 'react';
import { formatUSD } from '../../utils/helpers';
import StarRatings from 'react-star-ratings';
import { FiEye, FiHeart, FiTrash } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import useAddToCard from './useAddToCard';
import { useUser } from '../../authentication/AuthContext';
import useAddToWishlist from '../wishList/useAddToWishlist';
import useDeleteWishlistItem from '../wishList/useDeleteWishlistItem';
import toast from 'react-hot-toast';
import useWishlistItems from '../wishList/useWishlistItems';
import useDeleteItem from './useDeleteItem';
import useCardItems from './useCardItems';

function CardItem({
   product: item,
   isSale,
   isProduct,
   isWishlist,
   inWishlist,
   inCart,
}) {
   const [showButton, setShowButton] = useState(false);
   const navigate = useNavigate();
   const { deleteItem } = useDeleteWishlistItem();
   const { wishlist = [] } = useWishlistItems();
   const { cart } = useCardItems();

   const { user } = useUser();
   const userId = user?.uid;
   const product = item;

   const {
      name,
      discount,
      img,
      price,
      rating,
      reviews,
      id,
      category,
      firebaseId,
   } = item;
   const { addItem, isPending, error } = useAddToCard(item.category);
   const { deleteCartItem } = useDeleteItem();
   const { addItemToWishlist, isAdding, wishError } = useAddToWishlist(
      item.category
   );

   const discountPersentage = Math.trunc((discount * 100) / price);

   function handleClick() {
      navigate(`/product/${id - 1}/${category}`);
   }

   function handleAddToCard(e) {
      e.stopPropagation();

      const isIn = cart?.some(
         (one) => one.id === product.id && one.category === product.category
      );
      console.log(isIn);

      if (isIn) {
         toast('This Product in Cart');
      } else {
         addItem({ userId, product });
      }
   }

   function handleWishlist(e) {
      e.stopPropagation();

      const product =
         wishlist.find(
            (one) => one.category === item.category && one.id === item.id
         ) || item;

      const firebaseId = product?.firebaseId;

      if (wishlist.length > 0 && inWishlist) {
         deleteItem({ userId, firebaseId, product });
      } else {
         addItemToWishlist({ userId, product });
      }
   }

   function handleDeleteWishlist(e) {
      e.stopPropagation();
      deleteItem({ userId, firebaseId, product });
   }

   return (
      <li className="flex flex-col gap-4 cursor-pointer max-w-[270px]">
         <div
            className="w-[270px] h-[250px] bg-gray-100 flex justify-center items-center relative rounded "
            onMouseEnter={() => setShowButton(true)}
            onMouseLeave={() => setShowButton(false)}
            onClick={handleClick}
         >
            <img
               src={img}
               alt="Sales products images"
               className="  h-[170px] "
            />

            {isWishlist ? (
               <div className="top-[12px] right-[12px] absolute w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center">
                  <FiTrash
                     className="text-xl hover:text-brandRed"
                     onClick={handleDeleteWishlist}
                  />
               </div>
            ) : (
               <>
                  <div className="top-[12px] right-[12px] absolute w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center">
                     <FiHeart
                        className={`text-xl lg:hover:text-brandRed ${
                           inWishlist ? '  text-brandRed' : ''
                        }`}
                        onClick={handleWishlist}
                     />
                  </div>
                  <div className="top-[58px] right-[12px] absolute w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center">
                     <FiEye className="text-xl" />
                  </div>
               </>
            )}

            {discount && isSale && (
               <span className="top-3 absolute left-3 bg-brandRed w-[55px] rounded text-gray-100 text-[12px] flex justify-center items-center font-light h-[20]">
                  <span className="opacity-85">{-discountPersentage}%</span>
               </span>
            )}

            <button
               onClick={handleAddToCard}
               disabled={isPending}
               className={`bg-black text-white absolute bottom-0 w-full py-2 rounded-bl rounded-br transition-all  duration-300 max-lg:hidden  ${
                  showButton ? 'opacity-100' : 'opacity-0'
               }`}
            >
               Add To Cart
            </button>

            <button
               onClick={handleAddToCard}
               disabled={isPending}
               className={`bg-black text-white absolute bottom-0 w-full py-2 rounded-bl rounded-br transition-all hidden duration-300 max-lg:block
                  
               `}
            >
               Add To Cart
            </button>
         </div>

         <div className="flex flex-col gap-2">
            <p className="text-base font-medium break-words">{name}</p>
            <p className="flex gap-3">
               {!isProduct && (
                  <>
                     <span className="text-brandRed text-sm">
                        {formatUSD(price - discount)}
                     </span>

                     <span className="line-through opacity-75 text-sm">
                        {formatUSD(price)}
                     </span>
                  </>
               )}
            </p>
            <span className=" flex items-center gap-2">
               {isProduct && (
                  <span className=" text-brandRed text-[15px] font-medium">
                     {formatUSD(price)}
                  </span>
               )}
               <StarRatings
                  rating={rating}
                  starRatedColor="gold"
                  starDimension="20px"
                  starSpacing=""
                  numberOfStars={5}
                  name="rating"
               />
               <span className=" text-sm opacity-70">({reviews})</span>
            </span>
         </div>
      </li>
   );
}

export default CardItem;
