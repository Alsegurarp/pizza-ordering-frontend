import React from 'react'
import Header from './Header'
import CartOverview from "../features/cart/CartOverview"
import { Outlet, useNavigation } from 'react-router-dom'
import Loader from './Loader';

function AppLayout() {
  
  const navigation = useNavigation();
  const isLoading = navigation.state == "loading";
  return (
    <div className='w-full h-full min-h-dvh flex flex-col space-y-4 justify-between'>

        {isLoading && <Loader />}
        <Header />

        <main >
            <Outlet />
        </main>

        <CartOverview />
    </div>
  )
}

export default AppLayout