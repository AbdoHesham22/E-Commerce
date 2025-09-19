import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { addToWishlist } from '../../services/apiServices';

function useAddToWishlist(category) {
   const queryClient = useQueryClient();
   const {
      mutate: addItemToWishlist,
      isPending: isAdding,
      error: wishError,
   } = useMutation({
      mutationFn: ({ userId, product }) => addToWishlist({ userId, product }),
      onSuccess: (data) => {
         toast.success('Item added to wishlist');
      },

      onMutate: async ({ userId, product }) => {
         await queryClient.cancelQueries(['wishlist', userId]);

         const previousData = queryClient.getQueryData(['wishlist', userId]);

         queryClient.setQueryData(['wishlist', userId], (old) => {
            return [product, ...old];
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
         toast.error('Error adding to cart');
      },
      onSettled: (data, error, { userId }) => {
         queryClient.invalidateQueries(['wishlist', userId]);
      },
   });

   return { addItemToWishlist, isAdding, wishError };
}

export default useAddToWishlist;
