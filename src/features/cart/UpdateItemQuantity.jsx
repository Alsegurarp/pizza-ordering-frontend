import React from 'react'
import { useDispatch } from 'react-redux'
import { decreaseItemQuantity, increaseItemQuantity } from './cartSlice';

function UpdateItemQuantity({pizzaId, currentQuantity}) {
    const dispatch = useDispatch();
    // increaseItemQuantity y decreaseItemQuantity


  return (
    <div className='flex flex-row gap-2 text-center items-center max-w-28'>
        <button 
            onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
            className='bg-yellow-400/60 hover:bg-yellow-500/80 text-md font-black text-white shadow-amber-600 shadow-md px-4 rounded-full '
            >-</button>
            <p className='text-lg font-medium justify-self-end'>{currentQuantity}</p>
        <button
            onClick={() => dispatch(increaseItemQuantity(pizzaId))}
            className='bg-yellow-400/60 hover:bg-yellow-500/80 text-md font-black text-white shadow-amber-600 shadow-md px-4 rounded-full '
            >+</button>
    </div>
  )
}

export default UpdateItemQuantity