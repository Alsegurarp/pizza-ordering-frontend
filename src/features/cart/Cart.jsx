import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from 'react-router-dom';
import { clearCart, getAllItems, getUserName, deleteItem} from "./cartSlice";
import CartItem from "./CartItem";


function Cart() {
  const cart = useSelector(getAllItems);
  const userName = useSelector(getUserName);

  const dispatch = useDispatch(clearCart)
  const emptyCart = cart.length

  const dispatchDelete = useDispatch(deleteItem);
  // deleteItem

  return (
    <div className="h-full w-full flex flex-col align-center justify-start">
      <Link to="/menu" className='bg-amber-600 hover:bg-amber-700 transition-colors text-white px-4 py-1 rounded-full max-w-48 mx-2 my-2'>&larr; Back to menu</Link>

      { emptyCart != 0 ? 
        (<h2 className="text-lg text-black px-4 font-medium">Your cart, {userName}:</h2>) : 
        (<h2 className="text-lg text-black px-4 font-medium">Place an order in our menu</h2>)}

      {cart.map((c, i) => (
        <CartItem key={i} item={c} />
      ))}

        { emptyCart != 0 ? 
        (<div className="flex flex-col gap-2 justify-center items-center">
            <Link to="/order/new" className='bg-amber-600 hover:bg-amber-700 transition-colors text-white px-6 py-2 rounded-full max-w-48 mx-2 my-2'>Order pizzas</Link>
            <button className='bg-gray-300 hover:bg-gray-400 transition-colors ring-white ring-1 text-white px-4 py-1 rounded-full max-w-48 mx-2 my-2' onClick={() => dispatchDelete()}>Clear cart</button>
        </div>) : (null)
        }
      
    </div>
  );
}

export default Cart;