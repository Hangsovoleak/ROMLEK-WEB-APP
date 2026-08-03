import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import About from "./pages/About";
import Products from "./pages/Products";
import Events from "./pages/Events";
import Contents from "./pages/Contents";
import Home from "./pages/Home";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contents" element={<Contents />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
