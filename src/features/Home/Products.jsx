import { useState } from 'react';
import Spinner from '../../ui/Spinner';
import OrangeButton from '../../ui/OrangeButton';
import Card from './Card';
import InfoCard from './InfoCard';
import InfoCardHeader from './InfoCardHeader';
import PaginationButtons from './PaginationButtons';
import useProducts from './useProducts';

function Products() {
   const [viewAll, setViewAll] = useState(false);
   const { products, isLoading, error } = useProducts();

   const [page, setPage] = useState(1);

   const pageSize = 4;
   const pageCount = Math.ceil(products?.length / pageSize);

   function onGoRight() {
      if (viewAll) return;

      page < pageCount ? setPage((curPage) => curPage + 1) : setPage(pageCount);
   }
   function onGoLeft() {
      if (viewAll) return;

      page > 1 ? setPage((curPage) => curPage - 1) : setPage(1);
   }

   const pagiData = products?.slice((page - 1) * pageSize, pageSize * page);

   const askedForView = viewAll ? products : products?.slice(0, 4);

   const finalData = viewAll ? askedForView : pagiData;

   function onViewAll() {
      setViewAll((cur) => !cur);
   }

   return (
      <>
         <InfoCard text="Our Products" full={true}>
            <InfoCardHeader>Explore Our Products</InfoCardHeader>
            <PaginationButtons
               onGoRight={onGoRight}
               onGoLeft={onGoLeft}
               viewAll={viewAll}
               page={page}
               pageCount={pageCount}
            />
         </InfoCard>

         {isLoading ? (
            <Spinner />
         ) : (
            <Card products={finalData} isProduct={true} />
         )}

         <div className="flex justify-center mt-[60px]">
            {!viewAll && (
               <OrangeButton onClick={onViewAll}>
                  View All Products
               </OrangeButton>
            )}
         </div>
      </>
   );
}

export default Products;
