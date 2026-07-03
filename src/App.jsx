import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home/Home";

const App = () => (
  <BrowserRouter>
    <div className="bg-[#F5F8FC] dark:bg-[#1b2226] min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  </BrowserRouter>
);

export default App;
