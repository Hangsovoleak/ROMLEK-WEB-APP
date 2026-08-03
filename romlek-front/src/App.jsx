import "./App.css";
import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import About from "./pages/About";
import Products from "./pages/Products";
import Events from "./pages/Events";
import Contents from "./pages/Contents";
import Home from "./pages/Home";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/products" element={<Products />} />

          <Route path="/events" element={<Events />} />

          <Route path="/contents" element={<Contents />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
