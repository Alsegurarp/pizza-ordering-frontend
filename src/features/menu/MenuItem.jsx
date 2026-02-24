import React from "react";
import { formatCurrency } from "../../utils/helpers";
import { useDispatch, useSelector } from "react-redux";
import { addItem, getCurrentQuantityById } from "../cart/cartSlice";
import DeleteItem from "../cart/DeleteItem";
import UpdateItemQuantity from "../cart/UpdateItemQuantity";

// 'menu'

function MenuItem({ pizza }) {
  const dispatch = useDispatch();
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const currentQuantity = useSelector(getCurrentQuantityById(id))

  function handleClick() {
    // we need to set the 'template' that our object has to send 
    const newItem = {
      pizzaId: id,
        name: name,
        quantity: 1,
        unitPrice: unitPrice,
        totalPrice: unitPrice * 1
    };
    dispatch(addItem(newItem))
  }

  return (
    <li key={id} className="w-full px-2 py-2 mt-2 bg-yellow-400/30 rounded-xl">
      <div className="flex flex-row gap-4 items-stretch">
        <img src={imageUrl} alt={name} className="rounded-lg w-40 h-40 object-cover" />
        <div className="flex flex-col justify-between flex-1 space-y-1">
          <div className="bg-white/60 py-4 px-2 rounded-lg">
            <p className="text-xl font-medium text-black">{name}</p>
            <div className="text-sm text-gray-700">
              {ingredients.join(', ')}
            </div>
          </div>
          <div className={`w-full px-2 py-2 rounded-full text-center ${soldOut ? 'bg-gray-700/60' : 'bg-white/80'} `}>
            {!soldOut ? <p className="font-bold text-lg">{formatCurrency(unitPrice)}</p> : <p className="text-white font-medium">Sold out</p>}
          </div>
          <div className="w-full flex items-center justify-center">
            {soldOut ? ('') : (
              <div className="flex flex-row w-full gap-4 py-1 justify-center">
              {currentQuantity == 0 ? 
              (
                <button className="w-full bg-yellow-500 hover:bg-yellow-600 transition-colors text-white px-2 py-2 rounded-full font-medium" onClick={handleClick}>Order</button>
              ) : ('')}
              {currentQuantity > 0 ? 
              (<div className="flex flex-row-reverse gap-8">
                <UpdateItemQuantity pizzaId={id} currentQuantity={currentQuantity} />
                <DeleteItem pizzaId={id} key={id} />
              </div>) : (null)}
              </div>)}
          </div>
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
