import { useContext } from "react";
import { CartContext } from "../contexts/cart-context";

const useCartContext = () => {
  const context = useContext(CartContext);
  return context;
};

export { useCartContext };
