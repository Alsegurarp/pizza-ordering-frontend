import React from 'react';
import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
import Username from '../features/user/Username';

function Header() {
  return (
    <header className='bg-yellow-600 flex flex-row h-12 justify-around items-center'>
        <Link to={"/"} className='text-black px-4 py-2 bg-white/80 hover:bg-white/50 shadow-xs rounded-full transition-colors'>Fast pizza app 🍕</Link >

        <SearchOrder />

        <Username />
    </header>
  )
}

export default Header