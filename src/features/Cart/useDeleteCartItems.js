import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCartItems as deleteCartItemsApi } from '../../services/apiServices';
import toast from 'react-hot-toast';

function useDeleteCarcItems(show) {
   const queryClient = useQueryClient();

   const { mutate: deleteCartItems, isPending } = useMutation({
      mutationFn: ({ userId }) => deleteCartItemsApi({ userId }),
      onSuccess: () => {
         queryClient.invalidateQueries('cart');
         show && toast.success('successfully deleted from Cart');
      },

      onError: () => {
         toast.error('Error deleting Products from Cart');
      },
   });

   return { deleteCartItems, isPending };
}

export default useDeleteCarcItems;
