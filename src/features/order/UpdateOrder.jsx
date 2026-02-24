import React from 'react'
import {useFetcher} from 'react-router-dom'
import { updateOrder } from '../../services/apiRestaurant';

function UpdateOrder({order}) {
    const fetcher = useFetcher();
    // to write data, we can by using a Form component that fetcher provides to us 

  return (
    <fetcher.Form method='PATCH'>
        <button className="font-base text-base bg-yellow-400 rounded-full px-4 py-1 text-white">Make priority</button>
    </fetcher.Form>
  )
}

export default UpdateOrder

export async function action({request, params})  {
    console.log(params);
    const data = {priority: true};
    await updateOrder(params.orderID, data);
    return null
}