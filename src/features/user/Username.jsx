import React from 'react';
import { useSelector } from 'react-redux';

function Username() {
  const nameUser = useSelector(state=> state.user.username)

  return (
    <p className='text-lg font-medium text-white'>{nameUser}</p>
  )
}

export default Username