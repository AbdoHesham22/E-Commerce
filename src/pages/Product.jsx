import Spinner from '../ui/Spinner';
import PageWrapper from '../ui/PageWrapper';
import Row from '../ui/Row';
import ProductImages from '../features/Product/ProductImages';
import ProductDetails from '../features/Product/ProductDetails';
import useProduct from '../features/Home/useProduct';
import { useEffect, useState } from 'react';
import useWishlistItems from '../features/wishList/useWishlistItems';
import useAddToWishlist from '../features/wishList/useAddToWishlist';
import useDeleteWishlistItem from '../features/wishList/useDeleteWishlistItem';
import { useUser } from '../authentication/AuthContext';

function Product() {
   const { product: item = {}, isLoading, error } = useProduct();
   const { addItemToWishlist, isAdding, wishError } = useAddToWishlist();
   const { deleteItem } = useDeleteWishlistItem();
   const { img } = item;
   const [fullProduct, setFullProduct] = useState({});
   const { wishlist = [] } = useWishlistItems();
   const { user } = useUser();

   const userId = user?.uid;

   const isIn = wishlist?.some(
      (one) => one.id === item.id && one.category === item.category
   );

   const product =
      wishlist.find(
         (one) => one.category === item.category && one.id === item.id
      ) || item;

   const firebaseId = product?.firebaseId;

   useEffect(() => {
      window.scrollTo({ top: 0 });
      const newData = { ...item, quantity: 1 };

      setFullProduct(newData);
   }, [item]);

   function increaseQty() {
      setFullProduct((prev) => {
         return { ...prev, quantity: prev.quantity + 1 };
      });
   }

   function decreaseQty() {
      setFullProduct((prev) => {
         return {
            ...prev,
            quantity: prev.quantity > 1 ? prev.quantity - 1 : prev.quantity,
         };
      });
   }

   function handleAddToWishlist() {
      if (isIn) {
         deleteItem({ userId, firebaseId, product });
      } else {
         addItemToWishlist({ userId, product });
      }
   }

   if (isLoading) return <Spinner />;
   return (
      <PageWrapper>
         <div className=" flex items-center  h-full">
            <Row
               styles={
                  'max-w-[1200px] flex justify-between max-lg:px-3 mx-auto max-sm:flex-col max-sm:gap-10 max-sm:items-center max-sm:justify-center max-sm:mb-16'
               }
            >
               <ProductImages img={img} />
               <ProductDetails
                  product={fullProduct}
                  increaseQty={increaseQty}
                  decreaseQty={decreaseQty}
                  handleAddToWishlist={handleAddToWishlist}
                  isIn={isIn}
               />
            </Row>
         </div>
      </PageWrapper>
   );
}

export default Product;
