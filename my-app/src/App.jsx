import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signin from "./pages/Signin";

function App() {
  return (
    <BrowserRouter>
  <Navbar />

  <main className="flex-grow">
    <Routes>
      <Route path="/" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  </main>

  <Footer />
</BrowserRouter>
  );
}

export default App;