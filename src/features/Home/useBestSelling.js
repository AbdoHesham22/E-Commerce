import { useQuery } from '@tanstack/react-query';
import { getBestSelling } from '../../services/apiServices';

function useBestSelling() {
   const {
      data: bestSelling,
      isLoading,
      error,
   } = useQuery({
      queryKey: ['bestSelling'],
      queryFn: getBestSelling,
   });

   return { bestSelling, isLoading, error };
}

export default useBestSelling;
