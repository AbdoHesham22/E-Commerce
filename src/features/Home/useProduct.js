import { useQuery } from '@tanstack/react-query';
import { getProduct } from '../../services/apiServices';
import { useParams } from 'react-router-dom';

function useProduct() {
   const { id, category } = useParams();
   //    console.log(id, category);
   const {
      data: product,
      isLoading,
      error,
   } = useQuery({
      queryKey: ['product', category, id],
      queryFn: () => getProduct({ id, category }),
   });

   return { product, isLoading, error };
}

export default useProduct;
