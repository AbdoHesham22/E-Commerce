import { Link } from 'react-router-dom';
import OrangeButton from '../../ui/OrangeButton';
import { FcGoogle } from 'react-icons/fc';
import { useState } from 'react';

function Form({ login, onLogInOrSignUp = {} }) {
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState();

   const { mutate, isPending, isSuccess, error } = onLogInOrSignUp;

   function handleLoginOrSignUp(e) {
      e.preventDefault();

      mutate({ email, password });
   }

   return (
      <form className="  max-w-[375px]" onSubmit={handleLoginOrSignUp}>
         {login && (
            <h1 className="mb-10 text-4xl max-md:text-xl font-medium">
               Log in to Exclusive
            </h1>
         )}
         <p className="mb-[48px]">Enter your details below</p>

         <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email or Phone Number"
            type="email"
            className="f focus:bg-gray-100 focus:outline-none border-b-2 pb-2 w-full bg-bgBody mb-10"
         />
         <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="f focus:bg-gray-100 focus:outline-none border-b-2 pb-2 w-full bg-bgBody mb-10 "
         />
         {login ? (
            <div className="flex items-center">
               <OrangeButton>Log in</OrangeButton>
               <p className="ml-auto text-brandRed cursor-pointer">
                  Forget Password?
               </p>
            </div>
         ) : (
            <div className="flex justify-center  flex-col gap-[30px] w-full">
               <div>
                  <OrangeButton styles={'w-full mb-[16px] '}>
                     Create New Account
                  </OrangeButton>
                  <OrangeButton
                     notOrange={'transparent'}
                     styles={
                        'w-full border-2  border-gray-300 flex items-center justify-center hidden'
                     }
                  >
                     <span className="mr-[14px] ">
                        <FcGoogle className="text-2xl" />
                     </span>
                     <span>Sign up with Google</span>
                  </OrangeButton>
               </div>
               <p className="flex justify-center">
                  <span className="mr-4">Already have account?</span>
                  <Link
                     to="/login"
                     className=" border-b-[1px] pb-[]2px border-black hover:text-brandRed cursor-pointer hover:border-brandRed transition-all duration-300"
                  >
                     Log in
                  </Link>
               </p>
            </div>
         )}
      </form>
   );
}

export default Form;
