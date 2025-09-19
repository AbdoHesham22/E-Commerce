import { FiHeart } from 'react-icons/fi';
import { HiOutlineShoppingCart, HiUser } from 'react-icons/hi2';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../authentication/AuthContext';
import useWishlistItems from '../features/wishList/useWishlistItems';
import useCardItems from '../features/Home/useCardItems';
import { FaSignOutAlt } from 'react-icons/fa';
import useSignOut from '../authentication/useSignOut';

function HeaderActions() {
   const { pathname } = useLocation();
   const { user } = useUser();
   const { wishlist } = useWishlistItems();
   const { cart } = useCardItems();
   const { logOut } = useSignOut();

   return (
      <div className="flex justify-between items-center gap-4 max-sm:hidden">
         {/* <div className="relative ">
            <input
               type="text"
               placeholder="What are you looking for? "
               className="bg-gray-100 px-[1rem] py-[.5rem]  rounded focus:outline-none focus:right-0 placeholder:text-xs  "
               name="search"
            />
            <svg
               className="absolute top-[10px] right-3 "
               width="24"
               height="24"
               viewBox="0 0 24 24"
               fill="none"
               xmlns="http://www.w3.org/2000/svg"
            >
               <path
                  d="M20 20L16.2223 16.2156M18.3158 11.1579C18.3158 13.0563 17.5617 14.8769 16.2193 16.2193C14.8769 17.5617 13.0563 18.3158 11.1579 18.3158C9.2595 18.3158 7.43886 17.5617 6.0965 16.2193C4.75413 14.8769 4 13.0563 4 11.1579C4 9.2595 4.75413 7.43886 6.0965 6.0965C7.43886 4.75413 9.2595 4 11.1579 4C13.0563 4 14.8769 4.75413 16.2193 6.0965C17.5617 7.43886 18.3158 9.2595 18.3158 11.1579V11.1579Z"
                  stroke="black"
                  stroke-width="1.5"
                  stroke-linecap="round"
               />
            </svg>
         </div> */}

         <Link to="wishlist">
            <div className=" relative h-8 w-8">
               {wishlist?.length > 0 && (
                  <span className=" absolute px-[6px] py-[2px] rounded-full -top-2  -right-1 bg-brandRed text-white text-xs">
                     {wishlist?.length}
                  </span>
               )}
               <FiHeart className="h-6 w-6" />
            </div>
         </Link>
         <Link to="cart">
            <div className=" relative h-8 w-8">
               {cart?.length > 0 && (
                  <span className=" absolute px-[6px] py-[2px] rounded-full -top-2  -right-1 bg-brandRed text-white text-xs">
                     {cart?.length}
                  </span>
               )}
               <HiOutlineShoppingCart className="h-6 w-6" />
            </div>
         </Link>

         {user && (
            <Link to="account">
               <div
                  className={`rounded-full h-9 w-9   flex justify-center items-center hover:bg-brandRed ${
                     pathname === '/account' ? 'bg-brandRed text-white' : ''
                  } transition-all duration-300 border border-gray-300 text-gray-500 hover:text-white`}
               >
                  <HiUser className={`h-6 w-6  transition-all duration-300 `} />
               </div>
            </Link>
         )}

         {user && (
            <div
               className="h-8 w-8 border flex items-center justify-center text-gray-500 hover:text-white border-gray-300 cursor-pointer hover:bg-brandRed transition-all duration-300"
               onClick={logOut}
            >
               <FaSignOutAlt className={`h-5 w-5  `} />
            </div>
         )}
      </div>
   );
}

export default HeaderActions;
