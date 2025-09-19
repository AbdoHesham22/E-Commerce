import { useState } from 'react';
import Spinner from '../../ui/Spinner';
import OrangeButton from '../../ui/OrangeButton';
import Card from './Card';
import InfoCard from './InfoCard';
import InfoCardHeader from './InfoCardHeader';
import useBestSelling from './useBestSelling';

function BestSelling() {
   const [viewAll, setViewAll] = useState(false);
   const { bestSelling, isLoading, error } = useBestSelling();

   const askedForView = viewAll ? bestSelling : bestSelling?.slice(0, 4);

   function onViewAll() {
      setViewAll(true);
   }

   return (
      <div>
         <InfoCard text="This Month" full={true}>
            <InfoCardHeader>Best Selling Products</InfoCardHeader>
            {!viewAll && (
               <OrangeButton onClick={onViewAll}>View All</OrangeButton>
            )}
         </InfoCard>

         {isLoading ? <Spinner /> : <Card products={askedForView} />}
      </div>
   );
}

export default BestSelling;
