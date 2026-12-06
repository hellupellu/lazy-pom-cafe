import { useEffect, useState } from "react";
import { CartContext } from "./cart-context";

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const userId = localStorage.getItem("customerToken")
      ? localStorage.getItem("customerId")
      : null;

    const savedCart = userId
      ? localStorage.getItem(`lazyPomCart_${userId}`)
      : sessionStorage.getItem("lazyPomCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    const userId = localStorage.getItem("customerToken")
      ? localStorage.getItem("customerId")
      : null;

    if (userId) {
      localStorage.setItem(`lazyPomCart_${userId}`, JSON.stringify(cartItems));
    } else {
      sessionStorage.setItem("lazyPomCart", JSON.stringify(cartItems));
    }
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

  const loginCart = (userId) => {
    const guestCart = JSON.parse(sessionStorage.getItem("lazyPomCart") || "[]");

    const savedCart = JSON.parse(
      localStorage.getItem(`lazyPomCart_${userId}`) || "[]",
    );

    const updatedCart = [...savedCart];

    for (const item of guestCart) {
      const existingItem = updatedCart.find(
        (product) => product.product_id === item.product_id,
      );

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        updatedCart.push(item);
      }
    }

    localStorage.setItem("customerId", String(userId));
    localStorage.removeItem("lazyPomCart");
    sessionStorage.removeItem("lazyPomCart");
    setCartItems(updatedCart);
  };

  const clearCart = () => {
    const userId = localStorage.getItem("customerId");

    if (userId) {
      localStorage.removeItem(`lazyPomCart_${userId}`);
    }

    localStorage.removeItem("lazyPomCart");
    sessionStorage.removeItem("lazyPomCart");
    setCartItems([]);
  };

  const logoutCart = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("customerId");
    sessionStorage.removeItem("lazyPomCart");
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
        loginCart,
        logoutCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartProvider };
