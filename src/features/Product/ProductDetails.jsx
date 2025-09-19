import StarRatings from 'react-star-ratings';
import { formatUSD } from '../../utils/helpers';
import OrangeButton from '../../ui/OrangeButton';
import { FiHeart } from 'react-icons/fi';
import { FaTruck, FaUndo } from 'react-icons/fa';
import { useCheckout } from '../../context/CheckOutContext';
import { useNavigate } from 'react-router-dom';

function ProductDetails({
   product,
   increaseQty,
   decreaseQty,
   handleAddToWishlist,
   isIn,
}) {
   const navigate = useNavigate();
   const { name, rating, price, inStock, reviews, desc, quantity } = product;
   const { setCheckArr } = useCheckout();

   function goToCheckout() {
      setCheckArr([product]);
      navigate('/checkout');
   }

   return (
      <div className="w-[400px] max-md:max-w-[340px] flex flex-col justify-between ">
         <div>
            <h1 className=" text-2xl max-md:text-lg font-semibold tracking-wider mb-4">
               {name}
            </h1>

            <div className=" flex gap-2 max-md:gap-1 items-center mb-4">
               <StarRatings
                  rating={rating}
                  starRatedColor="gold"
                  starDimension="20px"
                  starSpacing=""
                  numberOfStars={5}
                  name="rating"
               />
               <span className=" text-black text-sm opacity-70">
                  ({reviews} Reviews)
               </span>
               {inStock && (
                  <span className=" text-lemon text-sm border-l-2  pl-2">
                     In Stock
                  </span>
               )}
            </div>

            <p className="text-2xl max-md:text-lg font-normal tracking-wider mb-6">
               {formatUSD(price)}
            </p>

            <p className=" text-sm font-normal pb-6 border-b border-b-black">
               {desc}
            </p>
         </div>

         <div className="flex items-center justify-between mt-6 mb-4">
            <div className="">
               <button
                  onClick={decreaseQty}
                  className="text-xl border px-3 max-md:text-base border-black rounded-tl rounded-bl py-1 hover:bg-brandRed hover:text-white transition-all duration-300 cursor-pointer"
               >
                  -
               </button>
               <span className=" inline-block w-14 text-center border border-black text-xl  py-1 max-md:text-base">
                  {quantity}
               </span>
               <button
                  onClick={increaseQty}
                  className="border rounded-tr rounded-br text-xl border-black px-3  py-1 hover:bg-brandRed hover:text-white max-md:text-base transition-all duration-300 cursor-pointer"
               >
                  +
               </button>
            </div>

            <OrangeButton
               small={true}
               onClick={goToCheckout}
               styles={'max-md:text-sm'}
            >
               Buy Now
            </OrangeButton>
            <div
               className=" border border-black p-2 rounded flex items-center justify-center cursor-pointer"
               onClick={handleAddToWishlist}
            >
               <FiHeart
                  className={`text-xl lg:hover:text-brandRed ${
                     isIn ? 'text-brandRed' : ''
                  }`}
               />
            </div>
         </div>

         <div className="rounded border border-black">
            <div className=" pl-5 flex items-center gap-5 py-6">
               <FaTruck className=" text-3xl" />
               <div>
                  <h3 className=" text-base font-medium mb-2">Free Delivery</h3>
                  <p className=" text-xs font-medium border-b border-black">
                     Enter your postal code for Delivery Availability
                  </p>
               </div>
            </div>
            <hr className=" border-black" />
            <div className=" pl-5 flex items-center gap-5 py-6">
               <FaUndo className=" text-2xl " />
               <div>
                  <h3 className=" text-base font-medium mb-2">
                     Return Delivery
                  </h3>
                  <p className=" text-xs font-medium ">
                     Free 30 Days Delivery Returns.
                  </p>
               </div>
            </div>
         </div>
      </div>
   );
}

export default ProductDetails;
