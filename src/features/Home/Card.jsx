import useWishlistItems from '../wishList/useWishlistItems';
import CardItem from './CardItem';
import useCardItems from './useCardItems';

function Card({ products, isSale, isProduct }) {
   const { wishlist } = useWishlistItems();
   const { cart } = useCardItems();
   return (
      <div className=" flex justify-center">
         <ul className="grid grid-cols-[repeat(auto-fit,270px)] gap-7 w-full mx-auto justify-center">
            {products?.map((product) => (
               <CardItem
                  inWishlist={wishlist?.some(
                     (item) =>
                        item.id === product.id &&
                        item.category === product.category
                  )}
                  inCart={cart?.some(
                     (item) =>
                        item.id === product.id &&
                        item.category === product.category
                  )}
                  product={product}
                  key={product.id}
                  isSale={isSale}
                  isProduct={isProduct}
               />
            ))}
         </ul>
      </div>
   );
}

export default Card;
