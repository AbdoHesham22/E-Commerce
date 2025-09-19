import { useMutation } from '@tanstack/react-query';
import { updateUser as updateUserApi } from '../../services/authApi';
import { useUser } from '../../authentication/AuthContext';

function useUpdateUser() {
   const { dispatch } = useUser();
   const { mutate: updateUser, isPending } = useMutation({
      mutationFn: updateUserApi,
      onSuccess: (user) => {
         console.log(user);
         dispatch({ type: 'LOGIN', payload: user });
         toast.success('Successfully upated User');
      },

      onError: () => {
         toast.error('Error upating User');
      },
   });

   return { updateUser, isPending };
}

export default useUpdateUser;
