import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";

import Navbar from "./components/Navbar";
import AdminGuard from "./components/AdminGuard";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import OrderConfirmation from "./pages/OrderConfirmation";
import Footer from "./components/Footer";

import Admin from "./pages/Admin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminFeedbacks from "./pages/AdminFeedbacks";
import AdminGallery from "./pages/AdminGallery";

import { CartProvider } from "./contexts/CartContext";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);

function App() {
  return (
    <CartProvider>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />

        <Route
          path="/shop"
          element={
            <PublicLayout>
              <Shop />
            </PublicLayout>
          }
        />

        <Route
          path="/product"
          element={
            <PublicLayout>
              <Product />
            </PublicLayout>
          }
        />

        <Route
          path="/cart"
          element={
            <PublicLayout>
              <Cart />
            </PublicLayout>
          }
        />

        <Route
          path="/checkout"
          element={
            <PublicLayout>
              <Checkout />
            </PublicLayout>
          }
        />

        <Route
          path="/order-confirmation"
          element={
            <PublicLayout>
              <OrderConfirmation />
            </PublicLayout>
          }
        />

        <Route
          path="/login"
          element={
            <PublicLayout>
              <Login />
            </PublicLayout>
          }
        />

        <Route
          path="/register"
          element={
            <PublicLayout>
              <Register />
            </PublicLayout>
          }
        />

        <Route
          path="/profile"
          element={
            <PublicLayout>
              <Profile />
            </PublicLayout>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminGuard>
              <Admin />
            </AdminGuard>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="feedbacks" element={<AdminFeedbacks />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;
