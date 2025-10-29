import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner.tsx";
import Category from "./Components/Category/Category";
import About from "./pages/about";
import Store from "./pages/store";
import Login from "./pages/login/login";
import OTP from "./pages/login/otp";
import Cart from "./pages/cart/cart";

function App() {
  const location = useLocation();
  const hideLayout =
    location.pathname === "/login/login" || location.pathname === "/login/otp";

  return (
    <main>
      {!hideLayout && (
        <>
          <Navbar />
          <Header />
        </>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Category />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/store" element={<Store />} />
        <Route path="/login/login" element={<Login />} />
        <Route path="/login/otp" element={<OTP />} />
        <Route path="/cart/cart" element={<Cart />} />
      </Routes>
    </main>
  );
}
export default App;
