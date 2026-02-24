import React from "react";
import CreateUser from "../features/user/CreateUser";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function Home() {
  const navegar = useNavigate()

  function handleClick() {
    navegar('/menu')
  }

  const userName = useSelector((state) => state.user.username);

  return (
    <div className="w-full flex flex-col items-center justify-center align-center">
      <h1 className="text-center text-lg font-semibold text-yellow-700 px-2 sm:px-4 md:px-6">
        <span className="text-yellow-950 text-xl">The best pizza.</span>
        <br />
        Straight out of the oven, straight to you.
      </h1>
      {userName == '' ? (<CreateUser />) : 
      <button 
        onClick={handleClick} 
        className="bg-yellow-400 px-4 py-2 rounded-full text-white shadow-xs hover:bg-yellow-500 transition-colors"
      >Continue ordering, {userName}</button>}
    </div>
  );
}

export default Home;
