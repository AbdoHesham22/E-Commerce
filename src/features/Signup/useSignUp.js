import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { signUp as signUpApi } from '../../services/authApi';

function useSignUp() {
   const navigate = useNavigate();

   const { mutate, isPending, isSuccess, error } = useMutation({
      mutationFn: ({ email, password }) => signUpApi({ email, password }),
      onSuccess: () => {
         toast.success('Successfully Loged In');
         navigate('/');
      },
      onError: (error) => {
         toast.error(error.message);
      },
   });

   return { mutate, isPending, isSuccess, error };
}

export default useSignUp;
