import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import "./cartSlice"
import { getItemsTotal, getTotalPrice } from './cartSlice';

function CartOverview() {
  const quantity = useSelector(getItemsTotal);
  const price = useSelector(getTotalPrice)

  

  return (
    <div className='w-full h-16 py-4 bg-yellow-600 flex flex-row align-center justify-around sticky bottom-0'>
    {price ? (
          <>
          <div className='flex flex-row min-w-[180px] px-2 py-2 rounded-full text-center bg-white/80 items-center justify-around'>
            <span className='text-black text-base space-x-6  items-center'>{quantity} pizzas</span>
            <span className='text-black text-base space-x-6 bg-yellow-600/40 px-4 rounded-full items-center'
            >$ {price}</span>
          </div>
          <Link to={"/cart"} className='bg-amber-600 hover:bg-amber-700 transition-colors text-white px-4 py-1 rounded-full'>Open cart &rarr;</Link>
        </>
      ) : (
        <Link to="/menu" className='bg-white/60 hover:bg-white/80 px-4 py-1 font-medium rounded-full'>Place an order</Link>
      )}
    </div>
  );
}

export default CartOverview;
