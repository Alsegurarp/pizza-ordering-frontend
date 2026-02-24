import React from "react";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getAllItems, getTotalPrice } from "../cart/cartSlice";
import { useState } from "react";
import store from '../../store'
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number

const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );
  
  function CreateOrder() {
  const [withPriority, setWithPriority] = useState(false);
  const {
    userName, 
    status: addressStatus, 
    position, 
    address,
    error: errorAddress,
  } = useSelector(state=> state.user);
  const isLoadingAddress = addressStatus === 'loading';

  const cart = useSelector(getAllItems);

  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  const formErrors = useActionData();
  const totalCartPrice = useSelector(getTotalPrice)
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;

  const dispatch = useDispatch();

  return (
    <div className="w-full h-full flex flex-col items-center md:items-start bg-gray-300 p-6">
      <h2 className="text-2xl font-black mb-8">Ready to order? Lets go!</h2>

      

      <Form method="POST" action="/order/new" className="w-full max-w-md space-y-6">
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-2 text-gray-700">First Name</label>
          <input 
            type="text" 
            name="customer"
            defaultValue={userName} 
            placeholder="What's your name?"
            required 
            className="rounded-full bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:bg-white transition"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-2 text-gray-700">Phone number</label>
          <input 
            type="tel" 
            name="phone" 
            placeholder="123-456-7890" 
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"  
            required 
            className="rounded-full bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:bg-white transition"
          />
          {formErrors?.phone && <p className="text-red-500 text-sm mt-2">{formErrors?.phone}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold mb-2 text-gray-700">Address</label>
          <div className="flex flex-row gap-2">
            <input 
            type="text" 
            name="address" 
            placeholder="Enter your address"
            disabled={isLoadingAddress}
            required 
            defaultValue={address}
            className="rounded-full bg-gray-100 px-4 py-3 text-sm placeholder-gray-400 border-none focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:bg-white transition min-w-64"
          />
          <input type='hidden' name="position" value={position.longitude && position.latitude ? `${position.latitude},${position.longitude}` : ''} />
          {<button onClick={() => dispatch(fetchAddress())} className="px-4 py-1 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors text-white font-mono text-base font-medium" disabled={isLoadingAddress}>Use my location</button>}
            {addressStatus === 'error' && <p className="text-red-500 text-sm mt-2">{errorAddress}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="w-5 h-5 rounded cursor-pointer accent-yellow-400"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="text-sm font-semibold text-gray-700 cursor-pointer">Want to give your order priority?</label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <button 
            disabled={isSubmitting || isLoadingAddress}
            className="w-full rounded-full bg-yellow-400 px-4 py-3 text-sm font-bold text-gray-900 hover:bg-yellow-300 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            {isSubmitting ? 'Placing order' : `Order now for ${formatCurrency(totalPrice)}`}
          </button>
        </div>
      </Form>
    </div>
  );
}

export async function action ({request}) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData)
  console.log(data);

  const order = {
    ...data, 
    cart: JSON.parse(data.cart),
    priority: data.priority === "true"
  }

  const newOrder = await createOrder(order);
  console.log(order);

  // handling errors:
  const errors = {}
  if(!isValidPhone(order.phone)) errors.phone = "Please, give us your correct phone number."
  
  if(Object.keys(errors).length > 0) return errors;

  store.dispatch(clearCart());
  // Deactivates redux optimizations, but in this way, we clean the cart

  return redirect(`/order/${newOrder.id}`);
  // the id is being created by the API

}


export default CreateOrder;
