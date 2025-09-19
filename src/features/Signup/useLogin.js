import { useMutation } from '@tanstack/react-query';
import { signIn } from '../../services/authApi';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function useLogin() {
   const navigate = useNavigate();

   const { mutate, isPending, isSuccess } = useMutation({
      mutationFn: ({ email, password }) => signIn({ email, password }),
      onSuccess: () => {
         navigate('/');
         toast.success('Successfully Loged In');
      },
      onError: (error) => {
         toast.error(error.message);
      },
   });

   return { mutate, isPending, isSuccess };
}

export default useLogin;
