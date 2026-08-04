import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Product from "./pages/Products";
import Events from "./pages/Events";
import Contents from "./pages/Contents";
import Footer from "./components/Footer";
import LoginForm from "./components/popups/SignIn";
import SignUpForm from "./components/popups/SignUp";
import ContactForm from "./pages/ContactForm";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Product />} />
        {/* Changed path from /goals to /products */}
        <Route path="/events" element={<Events />} />
        <Route path="/contents" element={<Contents />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/contact" element={<ContactForm />} />
        {/* Cleaned up path from /loginForm to /login */}
      </Routes>
      <Footer />
    </div>
  );
}
export default App;
