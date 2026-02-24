import React, { useEffect } from "react";
// Test ID: IIDSAT

import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import { getOrder } from "../../services/apiRestaurant";
import { useFetcher, useLoaderData } from "react-router-dom";
import UpdateOrder from "./UpdateOrder";

function Order() {
  const order = useLoaderData();

  const fetcher = useFetcher();

  useEffect(function() {
    if(!fetcher.data && fetcher.state == 'idle') fetcher.load('/menu')
  },[fetcher])
  // this is triggering the fetch function inside '/menu' and keeping the content inside our fetcher variable

  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    cart,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  const entries = Object.entries(cart)

  return (
    <div className="w-full h-full flex flex-col items-center space-y-4 bg-white">
      <div className="bg-black/5 w-4/5 text-center justify-center rounded-xl py-2 mt-2 flex flex-col sm:grid sm:grid-cols-2">
        <h2 className="font-medium text-xl font-mono">Order <span className="text-green-600 font-black">#{id}</span> Status</h2>
        <div className="flex flex-row justify-center gap-4">
          {priority && <span className="font-medium text-base bg-red-800 px-4 py-1 rounded-full text-white">Priority:</span>}
          <span className="font-base text-base bg-green-700 rounded-full px-4 py-1 text-white">{status} order</span>
        </div>
      </div>

      <div className="bg-black/5 w-4/5 text-center justify-center rounded-xl py-2 mt-2 grid grid-cols-2">
        <p className="text-md text-black font-black font-mono">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left`
            : "Order should have arrived"}
        </p>
        <p className="text-gray-600 font-mono text-base ">(Estimated delivery: {formatDate(estimatedDelivery)})</p>
      </div>

      <div className="w-4/5 px-4 bg-white">
        {entries.map(([key, item]) => (
          <div key={item.id} className="bg-black/5 px-2 py-1 rounded-md flex flex-col justify-between min-w-max border-b-1 mb-2 border-gray-600/50">
          <div className="flex flex-row justify-between min-w-max">
            <div className="flex flex-row gap-2">
              <p className="text-black font-mono font-black">{item.quantity}x</p>
              <p className="text-black font-medium">{item.name}</p>
            </div>
            <p className="text-black font-mono font-black">{formatCurrency(item.unitPrice)}</p>
          </div>
        <div className="flex flex-row gap-1 ">
              {fetcher?.data ? (
                (() => {
                  const menuItem = Object.values(fetcher.data).find(m => m.name === item.name);
                  const ingredients = menuItem?.ingredients || [];
                  return <p className="text-gray-600 text-sm">{ingredients.length > 0 ? ingredients.join(', ') : 'Loading...'}</p>;
                })()
              ) : null}
          </div>
        </div>
        ))}
      </div>

      <div className="bg-gradient-to-t from-gray-400/5 to-gray-300 w-4/5 text-start justify-center rounded-xl py-2 mt-2 px-8">
        <p className="text-md text-black ">Price pizza: {formatCurrency(orderPrice)}</p>
        {priority && <p className="text-md text-black ">Price priority: {formatCurrency(priorityPrice)}</p>}
        <p className="text-md text-black font-black font-mono">To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}</p>
        {!priority && <UpdateOrder order={order} />}
      </div>
    </div>
  );
}

export async function loader({params}) {
  const order = await getOrder(params.orderID);
  return order;
}



export default Order;