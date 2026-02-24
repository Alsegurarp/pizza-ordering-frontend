import React from 'react'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
      if (!username) return;

      dispatch(updateName(username))
      setUsername('');
      navigate('/menu');
  }

  return (
    <div className='items-center justify-center flex flex-col w-full px-2 sm:px-4 md:px-6'>
      <form onSubmit={handleSubmit}>
        <p className='text-md mt-4'>👋 Welcome! Please start by telling us your name:</p>

        <input
          type="text"
          placeholder="Your full name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className='ring-1 ring-yellow-500 rounded-full px-4 py-1 my-2 w-full max-w-80'
        />

        {username !== '' && (
          <div className='flex items-end justify-end'>
              <button className='bg-amber-600 hover:bg-amber-700 transition-colors text-white px-4 py-1 rounded-full' >Start ordering</button>
          </div>
        )}
      </form>
    </div>
  );
}

export default CreateUser;
