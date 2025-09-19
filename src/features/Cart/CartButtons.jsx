import { useNavigate } from 'react-router-dom';
import OrangeButton from '../../ui/OrangeButton';
import { useUser } from '../../authentication/AuthContext';
import useDeleteCarcItems from './useDeleteCartItems';

function CartButtons() {
   const navigate = useNavigate();
   const { user } = useUser();
   const userId = user.uid;

   const { deleteCartItems, isPending } = useDeleteCarcItems();

   return (
      <div className="flex justify-between items-center max-w-full">
         <OrangeButton
            notOrange={'transparent'}
            styles={'border-black'}
            onClick={() => navigate('/')}
         >
            Return To Shop
         </OrangeButton>
         <OrangeButton
            notOrange={'transparent'}
            styles={'border-black'}
            onClick={() => deleteCartItems({ userId })}
            disabled={isPending}
         >
            Remove Cart
         </OrangeButton>
      </div>
   );
}

export default CartButtons;
