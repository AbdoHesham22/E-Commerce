import { useEffect, useState } from 'react';
import { formatUSD } from '../../utils/helpers';
import CartTable from './CartTable';
import useCardItems from '../Home/useCardItems';
import Spinner from '../../ui/Spinner';

function CartRow({ children }) {
   return children;
}

export default CartRow;
