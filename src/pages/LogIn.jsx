import { useEffect, useState } from 'react';
import Form from '../features/Signup/Form';
import SignUpContainer from '../features/Signup/SignUpContainer';
import useLogin from '../features/Signup/useLogin';
import PageWrapper from '../ui/PageWrapper';
import { checkAuthState } from '../services/authApi';
import { useNavigate } from 'react-router-dom';

function LogIn() {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);
   const useLoginProps = useLogin();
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
               'max-w-[1300px] flex justify-between mt-[60px] gap-5 items-center max-sm:justify-center max-lg:px-3'
            }
         >
            <img
               src="login.png"
               alt="signup pic"
               className=" max-xl:max-h-[500px] max-md:h-[450px] max-sm:hidden "
            />

            <Form login={true} onLogInOrSignUp={useLoginProps} />
         </SignUpContainer>
      </PageWrapper>
   );
}

export default LogIn;
