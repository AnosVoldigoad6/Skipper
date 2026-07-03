import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

// Общий каркас для всех страниц: Header (Navbar) + контент страницы через Outlet + Footer.
const Layout = () => (
  <div className="bg-[#F5F8FC] dark:bg-[#1b2226] min-h-screen">
    <Navbar />
    <Outlet />
    <Footer />
  </div>
);

export default Layout;
