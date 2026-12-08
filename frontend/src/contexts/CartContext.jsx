import { useEffect, useState } from "react";
import { CartContext } from "./cart-context";

/** Manages the shopping cart state and share it with other components.
 * @param {Object} props - the component's properties.
 * @param {React.ReactNode} props.children - The child components that will have access to the cart context.
 */
const CartProvider = ({ children }) => {
  /** Load the saved shopping cart. */
  const [cartItems, setCartItems] = useState(() => {
    const userId = localStorage.getItem("customerToken")
      ? localStorage.getItem("customerId")
      : null;

    const savedCart = userId
      ? localStorage.getItem(`lazyPomCart_${userId}`)
      : sessionStorage.getItem("lazyPomCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  /** Save the shopping cart when it changes. */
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

  /** Add a product to the shopping cart.
   * @param {Object} product - the product to add to the cart.
   * @param {number} quantity - the quantity of the product to add.
   */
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

  /** Change the quantity of a product in the shopping cart.
   * @param {number} productId - the ID of the product to change the quantity for.
   * @param {number} amount - the amount to change the quantity by (positive or negative).
   */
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

  /** Remove a product from the shopping cart.
   * @param {number} productId - the ID of the product to remove from the cart.
   */
  const removeFromCart = (productId) => {
    const updatedCart = cartItems.filter(
      (item) => item.product_id !== productId,
    );

    setCartItems(updatedCart);
  };

  /** Combine the guest cart with the user's cart after login.
   * @param {number} userId - the ID of the logged-in user.
   */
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

  /** Clear the shopping cart. */
  const clearCart = () => {
    const userId = localStorage.getItem("customerId");

    if (userId) {
      localStorage.removeItem(`lazyPomCart_${userId}`);
    }

    localStorage.removeItem("lazyPomCart");
    sessionStorage.removeItem("lazyPomCart");
    setCartItems([]);
  };

  /** Clear the shopping cart and user information when the user logs out. */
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
