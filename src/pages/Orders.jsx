import { FaCheckCircle } from 'react-icons/fa';
import { useUser } from '../authentication/AuthContext';
import useGetOrders from '../orders/useGetOrders';
import PageWrapper from '../ui/PageWrapper';
import Row from '../ui/Row';
import OrangeButton from '../ui/OrangeButton';
import Empty from '../ui/Empty';
import { formatUSD } from '../utils/helpers';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Spinner from '../ui/Spinner';

function Orders() {
   const navigate = useNavigate();
   const [allOrders, setAllOrders] = useState(false);
   const { user } = useUser();
   const userId = user.uid;
   const { data = [], isLoading, error } = useGetOrders();

   const justOne = data.length === 1;

   const items = !allOrders
      ? data?.map((item) => Object.values(item).filter((itm) => itm.id))[
           data.length - 1
        ]
      : data
           ?.map((item) => Object.values(item).filter((itm) => itm.id))
           .reverse();

   function viewAllOrders() {
      setAllOrders(!allOrders);
   }

   if (isLoading) return <Spinner />;
   if (!items) return <Empty order={'No orders yet :) 😊'} />;
   return (
      <PageWrapper>
         <Row styles={'max-w-[1200px] mx-auto min-h-screen max-lg:px-3'}>
            <div className=" my-[60px] max-lg:p-3">
               <div>
                  <h1 className=" flex items-center gap-6 font-bold text-3xl max-xs:text-xl">
                     <FaCheckCircle size={50} color="green" /> Order Placed
                     Successfully!
                  </h1>
                  <p className=" mt-5 font-medium text-xl max-xs:text-base">
                     Thank you for your purchase, abdo! Your order will be
                     delivered in 2 days. Payment will be collected upon
                     delivery.
                  </p>
               </div>

               <div className=" mt-10">
                  {allOrders &&
                     items.map((ItemsArray, index) => (
                        <ul key={index} className=" mb-10">
                           <h3 className=" font-medium text-xl max-sm:text-base mb-5 text-brandRed bg-gray-100 text-center p-1">
                              {index === 0
                                 ? 'This is your most recent Order'
                                 : `Order ${index + 1}`}
                           </h3>
                           {ItemsArray.map((item, index) => (
                              <li
                                 key={index}
                                 className=" flex mb-2 items-center"
                              >
                                 <div className=" flex items-center justify-between w-[60%]">
                                    <img
                                       src={item.img}
                                       className=" h-10 max-xs:h-7"
                                    />
                                    <h2 className=" max-xs:text-xs">
                                       {item.name}
                                    </h2>

                                    <div className=" max-xs:text-xs">
                                       (×{item.quantity})
                                    </div>
                                 </div>
                                 <p className=" ml-auto max-xs:text-xs">
                                    {formatUSD(
                                       item.category !== 'flashSales'
                                          ? item.quantity * item.price
                                          : item.quantity *
                                               (item.price - item.discount)
                                    )}
                                 </p>
                              </li>
                           ))}

                           <div className=" flex items-center justify-between mt-5 bg-gray-100 p-1 ">
                              <h3 className=" text-lg font-medium max-xs:text-base">
                                 Total:
                              </h3>
                              <p>
                                 {formatUSD(
                                    (ItemsArray || []).reduce(
                                       (acc, cur) =>
                                          cur.category !== 'flashSales'
                                             ? acc + cur.quantity * cur.price
                                             : acc +
                                               cur.quantity *
                                                  (cur.price - cur.discount),
                                       0
                                    )
                                 )}
                              </p>
                           </div>
                        </ul>
                     ))}

                  {!allOrders && (
                     <ul>
                        {items.map((item, index) => (
                           <li key={index} className=" flex mb-2 items-center">
                              <div className=" flex items-center justify-between w-[60%]">
                                 <img
                                    src={item.img}
                                    className=" h-10 max-xs:h-7"
                                 />
                                 <h2 className=" max-xs:text-xs">
                                    {item.name}
                                 </h2>

                                 <div className=" max-xs:text-xs">
                                    (×{item.quantity})
                                 </div>
                              </div>
                              <p className=" ml-auto max-xs:text-xs">
                                 {formatUSD(
                                    item.category !== 'flashSales'
                                       ? item.quantity * item.price
                                       : item.quantity *
                                            (item.price - item.discount)
                                 )}
                              </p>
                           </li>
                        ))}
                        <div className=" flex items-center justify-between mt-5 bg-gray-100 p-1 ">
                           <h3 className=" text-lg font-medium max-xs:text-base">
                              Total:
                           </h3>
                           <p>
                              {formatUSD(
                                 (items || []).reduce(
                                    (acc, cur) =>
                                       cur.category !== 'flashSales'
                                          ? acc + cur.quantity * cur.price
                                          : acc +
                                            cur.quantity *
                                               (cur.price - cur.discount),
                                    0
                                 )
                              )}
                           </p>
                        </div>
                     </ul>
                  )}
               </div>
               <div className=" flex items-center justify-between max-xs:flex-col max-xs:items-stretch max-xs:justify-normal mt-10">
                  <OrangeButton onClick={() => navigate('/')}>
                     Back to Home
                  </OrangeButton>

                  {(!allOrders && justOne) || (
                     <OrangeButton onClick={viewAllOrders}>
                        View All Orders
                     </OrangeButton>
                  )}
               </div>
            </div>
         </Row>
      </PageWrapper>
   );
}

export default Orders;
