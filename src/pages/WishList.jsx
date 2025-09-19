import CardItem from '../features/Home/CardItem';
import useWishlistItems from '../features/wishList/useWishlistItems';
import OrangeButton from '../ui/OrangeButton';
import PageWrapper from '../ui/PageWrapper';
import Spinner from '../ui/Spinner';
import Row from '../ui/Row';
import Empty from '../ui/Empty';
import useAddAllToCart from '../features/wishList/useAddAllToCart';
import { useUser } from '../authentication/AuthContext';
import useCardItems from '../features/Home/useCardItems';

function WishList() {
   const { user } = useUser();
   const { wishlist, isLoading, error } = useWishlistItems();
   const { cart } = useCardItems();
   const { addItems, isPending, AddingError } = useAddAllToCart();
   const userId = user?.uid;

   const notInCart = wishlist?.filter((product) => {
      return !cart?.some(
         (item) => item.id === product.id && item.category === product.category
      );
   });

   const products = notInCart;

   function addAllToCart() {
      if (!wishlist || wishlist?.length === 0 || notInCart?.length === 0)
         return;
      addItems({ userId, products });
   }

   if (isLoading) return <Spinner />;

   return (
      <PageWrapper>
         {wishlist?.length === 0 ? (
            <Empty name={'Wishlist'} styles={'mt-auto'} />
         ) : (
            <Row styles={'mt-[80px] max-w-[1200px] max-lg:px-3 mx-auto'}>
               <div className=" flex justify-between items-center">
                  <p>Wishlist ({wishlist?.length})</p>
                  <OrangeButton
                     notOrange={true}
                     onClick={addAllToCart}
                     disabled={isPending}
                  >
                     Move All To Bag
                  </OrangeButton>
               </div>

               <ul className=" mt-[60px] flex gap-[30px] justify-center items-center flex-wrap mb-[60px]">
                  {wishlist?.map((product, index) => (
                     <CardItem
                        allData={products}
                        product={product}
                        key={index}
                        isWishlist={true}
                        isProduct={
                           product.category !== 'flashSales' ? true : false
                        }
                     />
                  ))}
               </ul>
            </Row>
         )}
      </PageWrapper>
   );
}

export default WishList;
