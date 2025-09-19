import { Outlet } from 'react-router-dom';
import Header from './Header';
import SaleHeader from './SaleHeader';
import Main from './Main';
import Container from './Container';
import Footer from './Footer';
import StyledAppLayout from './StyledAppLayout';

/// https://e-commerce-9c188-default-rtdb.firebaseio.com/

//// https://e-commerce-9c188-default-rtdb.firebaseio.com/products.json

////https://e-commerce-9c188-default-rtdb.firebaseio.com/flashSales.json

////https://e-commerce-9c188-default-rtdb.firebaseio.com/bestSelling.json

function AppLayout() {
   return (
      <StyledAppLayout>
         <Main>
            <div>
               <SaleHeader />
               <Header />
            </div>
            <Outlet />
         </Main>
         <Footer />
      </StyledAppLayout>
   );
}

export default AppLayout;
