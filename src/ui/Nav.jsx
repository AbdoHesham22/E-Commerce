import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../authentication/AuthContext';

function Nav() {
   const { pathname } = useLocation();
   const { user } = useUser();

   return (
      <nav className=" max-sm:hidden">
         <ul
            className="flex justify-center items-center gap-[3rem] px-[5rem] 
"
         >
            <Link
               to="/"
               className={`font-normal text-[1rem] text-black ${
                  pathname === '/' ? 'border-b-[1px]' : ''
               } border-black`}
            >
               Home
            </Link>
            <Link
               to="/contact"
               className={`font-normal text-[1rem] text-black ${
                  pathname === '/contact' ? 'border-b-[1px]' : ''
               } border-black`}
            >
               Contact
            </Link>
            <Link
               to="/about"
               className={`  font-normal text-[1rem] text-black ${
                  pathname === '/about' ? 'border-b-[1px]' : ''
               } border-black`}
            >
               About
            </Link>

            {/* {!user && (
               <Link
                  to="/signup"
                  className={`font-normal text-[1rem] text-black ${
                     pathname === '/signup' ? 'border-b-[1px]' : ''
                  } border-black`}
               >
                  Sing Up
               </Link>
            )} */}
         </ul>
      </nav>
   );
}

export default Nav;
