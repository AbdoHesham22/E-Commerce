import SignUpContainer from '../features/Signup/SignUpContainer';

import Form from '../features/Signup/Form';
import PageWrapper from '../ui/PageWrapper';
import useSignUp from '../features/Signup/useSignUp';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { checkAuthState } from '../services/authApi';

function Signup() {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);
   const useSignUpProps = useSignUp();
   const navigate = useNavigate();

   useEffect(() => {
      const unSubscribe = checkAuthState(setUser, setLoading);

      return () => unSubscribe();
   }, []);

   console.log(user, loading);
   if (user && !loading) navigate('/');

   return (
      <PageWrapper>
         <SignUpContainer
            styles={
               'max-w-[1300px] flex justify-between gap-5 mt-[60px] items-center max-sm:justify-center max-sm:gap-12 max-lg:px-3'
            }
         >
            <img
               src="login.png"
               alt="signup pic"
               className=" max-xl:max-h-[500px] max-md:h-[450px] max-sm:hidden"
            />

            <Form onLogInOrSignUp={useSignUpProps} />
         </SignUpContainer>
      </PageWrapper>
   );
}

export default Signup;
