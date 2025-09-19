import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../../services/apiServices';

function useProducts() {
   const {
      data: products,
      isLoading,
      error,
   } = useQuery({
      queryKey: ['products'],
      queryFn: getProducts,
      staleTime: 1000 * 60 * 5,
   });

   return {
      products,
      isLoading,
      error,
   };
}

export default useProducts;
