import { useEffect, useState } from "react";
import { CartContext } from "./cart-context";

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("lazyPomCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("lazyPomCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Lisää tuote ostoskoriin
  const addToCart = (product, quantity) => {
    const existingItem = cartItems.find(
      (item) => item.product_id === product.product_id,
    );

    if (existingItem) {
      const updatedCart = cartItems.map((item) => {
        if (item.product_id === product.product_id) {
          return { ...item, quantity: item.quantity + quantity };
        }
        return item;
      });

      setCartItems(updatedCart);
    } else {
      const newItem = {
        ...product,
        price: Number(product.price),
        quantity: quantity,
      };

      setCartItems([...cartItems, newItem]);
    }
  };

  // Muuttaa tuotteen määrää
  const changeQuantity = (productId, amount) => {
    const updatedCart = cartItems
      .map((item) => {
        if (item.product_id === productId) {
          return { ...item, quantity: item.quantity + amount };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    setCartItems(updatedCart);
  };

  // Poistaa tuotteen ostoskorista
  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(
      (item) => item.product_id !== productId,
    );

    setCartItems(updatedCart);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        changeQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartProvider };
