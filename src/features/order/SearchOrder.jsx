import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function SearchOrder() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault();
        if(!query) return;

        navigate(`/order/${query}`)
        setQuery("")
    }

  return (
    <form onSubmit={handleSubmit}>
        <input placeholder='Search order by #' value={query} onChange={(e) => setQuery(e.target.value)} className='bg-white/40 text-black px-4 py-2 rounded-full ring-0 ring-amber-600'/>
    </form>
  )
}

export default SearchOrder