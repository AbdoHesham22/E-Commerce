import { useEffect } from 'react';
import BestSelling from '../features/Home/BestSelling';
import BigFrame from '../features/Home/BigFrame';
import Categories from '../features/Home/Categories';
import HomeContainer from '../features/Home/HomeContainer';
import Informations from '../features/Home/Informations';
import NewArrival from '../features/Home/NewArrival';
import Products from '../features/Home/Products';
import Sales from '../features/Home/Sales';
import UpArrow from '../features/Home/UpArrow';
import Container from '../ui/Container';
import PageWrapper from '../ui/PageWrapper';
import Row from '../ui/Row';
import SideBar from '../ui/SideBar';

function Home() {
   return (
      <PageWrapper>
         <HomeContainer styles=" max-w-[1200px]  mx-auto  max-lg:px-3">
            <Row
               styles={
                  'flex justify-between items-center max-md:justify-center'
               }
            >
               <SideBar />
            </Row>

            <Row styles="mt-[140px] mx-auto max-md:mt-[60px]">
               <Sales />
            </Row>

            <Row styles="mt-[80px] ">
               <Categories />
            </Row>

            <Row styles="mt-[70px] ">
               <BestSelling />
            </Row>

            <Row styles="mt-[140px] ">
               <BigFrame />
            </Row>

            <Row styles="mt-[71px]">
               <Products />
            </Row>

            <Row styles="mt-[140px]">
               <NewArrival />
            </Row>

            <Row styles="mt-[140px] mb-[140px] max-lg:mb-10">
               <Informations />
            </Row>

            <UpArrow />
         </HomeContainer>
      </PageWrapper>
   );
}

export default Home;
