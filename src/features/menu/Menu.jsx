import React from "react";
import { getMenu } from "../../services/apiRestaurant";
import { useLoaderData } from "react-router-dom";
import MenuItem from './MenuItem'

function Menu() {
  const menu = useLoaderData();

  return (
    <ul className="flex flex-col px-4">
      {menu.map(pizza => <MenuItem pizza={pizza} key={pizza.id} /> )}
    </ul>
  )
}

// loader has to return all that data from getMenu - which has the API from our client
export async function loader() {
  const menu = await getMenu();
  return menu;
}


export default Menu;
