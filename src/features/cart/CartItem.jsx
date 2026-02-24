import { useSelector } from "react-redux";
import { formatCurrency } from "../../utils/helpers";
import { getCurrentQuantityById } from "./cartSlice";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice, unitPrice } = item;
  const currentQuantity = useSelector(getCurrentQuantityById(pizzaId))

  return (
    <div className="flex flex-row justify-between w-full px-4 rounded-full bg-gray-400/20 py-3 mb-2">
      <div className="flex flex-row gap-2">
        <p className="text-black font-medium">{quantity} x</p>
        <p className="text-black font-medium">{name}</p>
        <p className="text-white font-ligth bg-black/60 px-2 py-1 rounded-lg">${unitPrice} per piece</p>
      </div>
      <div className="flex flex-row gap-6">
        <p className="text-black font-medium">{formatCurrency(totalPrice)}</p>
        <UpdateItemQuantity pizzaId={pizzaId} currentQuantity={currentQuantity} />
        <DeleteItem pizzaId={pizzaId}  />
      </div>
    </div>
  );
}

export default CartItem;
