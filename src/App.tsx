import React from "react";
// import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Header from "./Components/Header/Header";
import Banner from "./Components/Banner/Banner.tsx";
import Category from "./Components/Category/Category";

function App() {
  return (
    <main>
      <Navbar />
      <Header />
      <Banner />
      <Category />
    </main>
  );
}

export default App;
