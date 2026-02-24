import React from 'react'
import { useDispatch } from 'react-redux'
import { deleteItem } from './cartSlice'

const DeleteItem = ({pizzaId}) => {
    const dispatch = useDispatch()

  return (
    <button className='bg-amber-600 hover:bg-amber-700 transition-colors text-white px-4 py-1 rounded-full' onClick={() => dispatch(deleteItem(pizzaId))}>Delete</button>
  )
}

export default DeleteItem