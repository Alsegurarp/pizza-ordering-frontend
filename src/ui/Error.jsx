import React from 'react'
import { useNavigate, useRouteError } from 'react-router-dom';

function Error() {
  const navigate = useNavigate();
  const error = useRouteError();

  console.log(error)

  return (
    <div className='flex flex-col justify-center align-middle items-center mx-w-128'>
      <div className='max-w-lg space-y-2 justify-center text-center'>
        <h1 className='text-black text-xl'>Something went wrong 😢</h1>
        <p className='text-black font-mono text-base'>{error.data || error.message}</p>
        <button onClick={() => navigate(-1)} className='px-4 py-2 text-white bg-yellow-400 hover:bg-yellow-500 transition-colors rounded-full '>&larr; Go back</button>
      </div>
    </div>
  );
}

export default Error;


