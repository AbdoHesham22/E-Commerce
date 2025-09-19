import { useMutation } from '@tanstack/react-query';
import { logOut as logOutApi } from '../services/authApi';

function useSignOut() {
   const { mutate: logOut, isPending } = useMutation({
      mutationFn: logOutApi,
      onSuccess: () => {
         console.log('mabrook');
      },
      onError: (error) => {
         console.log(error);
      },
   });

   return { logOut, isPending };
}

export default useSignOut;
