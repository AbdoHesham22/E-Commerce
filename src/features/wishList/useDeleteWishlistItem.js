import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteWishlistItem } from '../../services/apiServices';
import toast from 'react-hot-toast';

function useDeleteWishlistItem() {
   const queryClient = useQueryClient();

   const { mutate: deleteItem, isPending } = useMutation({
      mutationFn: ({ userId, firebaseId, product }) =>
         deleteWishlistItem({ userId, firebaseId, product }),
      onSuccess: () => {
         // queryClient.invalidateQueries(['wishlist']);
         toast.success('Product deleted successfully');
      },

      onMutate: async ({ userId, firebaseId }) => {
         await queryClient.cancelQueries(['wishlist', userId]);

         const previousData = queryClient.getQueryData(['wishlist', userId]);

         queryClient.setQueryData(['wishlist', userId], (old) => {
            return old.filter((product) => product.firebaseId !== firebaseId);
         });

         return { previousData };
      },

      onError: (error, oobjData, context) => {
         if (context.previousData) {
            queryClient.setQueryData(
               ['wishlist', oobjData.userId],
               context.previousData
            );
         }
         toast.error('Error deleting Product from Wishlist');
      },
      onSettled: (data, error, { userId }) => {
         queryClient.invalidateQueries(['wishlist', userId]);
      },
   });

   return { deleteItem, isPending };
}

export default useDeleteWishlistItem;
