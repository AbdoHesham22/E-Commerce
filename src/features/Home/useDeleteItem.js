import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCartItem as deleteCartItemApi } from '../../services/apiServices';
import toast from 'react-hot-toast';

function useDeleteItem() {
   const queryClient = useQueryClient();

   const { mutate: deleteCartItem, isPending } = useMutation({
      mutationFn: ({ userId, firebaseCardId }) =>
         deleteCartItemApi({ userId, firebaseCardId }),
      onSuccess: () => {
         toast.success('Product deleted successfully from Cart');
      },

      onMutate: async ({ userId, firebaseCardId }) => {
         await queryClient.cancelQueries(['cart', userId]);

         const previousData = queryClient.getQueryData(['cart', userId]);

         queryClient.setQueryData(['cart', userId], (old) => {
            return old.filter(
               (product) => product.firebaseCardId !== firebaseCardId
            );
         });

         return { previousData };
      },

      onError: (error, oobjData, context) => {
         if (context.previousData) {
            queryClient.setQueryData(
               ['cart', oobjData.userId],
               context.previousData
            );
         }
         toast.error('Error deleting Product from Cart');
      },
      onSettled: (data, error, { userId }) => {
         queryClient.invalidateQueries(['cart', userId]);
      },
   });

   return { deleteCartItem, isPending };
}

export default useDeleteItem;
