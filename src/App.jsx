import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./ui/Home";
import Menu, {loader as MenuLoader} from "./features/menu/Menu"
import Cart from "./features/cart/Cart"
import CreateOrder, {action as OrderAction} from "./features/order/CreateOrder"
import Order, {loader as OrderLoader} from "./features/order/Order"
import {action as UpdateOrder} from './features/order/UpdateOrder';
import AppLayout from "./ui/AppLayout";
import Error from "./ui/Error"


const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <Home/>
      },
      {
        path: '/menu',
        element: <Menu />,
        loader: MenuLoader,
        errorElement: <Error />,
    },
    {
      path: '/cart',
      element: <Cart />
    },
    {
      path: '/order/new',
      element: <CreateOrder />,
      action: OrderAction,
      errorElement: <Error />
    },
    {
      path: '/order/:orderID',
      element: <Order />,
      loader: OrderLoader,
      errorElement: <Error />,
      action: UpdateOrder
    },
  ]
  },
])

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App