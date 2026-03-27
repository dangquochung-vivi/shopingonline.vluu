import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaTags, FaBoxOpen, FaShoppingCart, FaUsers, FaSignOutAlt } from "react-icons/fa";
import MyContext from "../contexts/MyContext";

const Menu = () => {
  const { username, setToken, setUsername } = useContext(MyContext);
  const location = useLocation();

  const lnkLogoutClick = () => {
    setToken("");
    setUsername("");
  };

  // Cấu hình danh sách Menu để dễ quản lý và mở rộng
  const menuItems = [
    { path: "/admin/home", label: "Home", icon: <FaHome /> },
    { path: "/admin/category", label: "Category", icon: <FaTags /> },
    { path: "/admin/product", label: "Product", icon: <FaBoxOpen /> },
    { path: "/admin/order", label: "Order", icon: <FaShoppingCart /> },
    { path: "/admin/customer", label: "Customer", icon: <FaUsers /> },
  ];

  // Kiểm tra route hiện tại để active menu
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="min-h-screen w-60 bg-[#0e1d39] text-white shadow-lg fixed top-0 left-0 z-50 flex flex-col">
      {/* Branding Section */}
      <div className="text-2xl font-bold mb-6 self-center text-center w-full text-gray-200 p-4 pb-0 mt-5">
        <span className="text-4xl tracking-widest font-bold relative z-50 ml-2.5 inline-block before:absolute before:bottom-0 before:opacity-50 before:left-0 before:z-[-1] before:h-3 before:w-full before:bg-[#adfff8]">
          HBV
        </span>
        <br /> 
        <span className="text-sm font-light tracking-widest uppercase opacity-70">Admin Panel</span>
      </div>

      <div className="border-b border-gray-600/50 my-4 mx-4"></div>

      {/* Main Navigation */}
      <div className="flex-grow flex flex-col items-start p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl w-full transition-all duration-300 group ${
              isActive(item.path) 
                ? "bg-white/10 shadow-inner" 
                : "hover:bg-white/5"
            }`}
          >
            <span className={`text-xl transition-colors ${
              isActive(item.path) ? "text-[#adfff8]" : "text-gray-400 group-hover:text-white"
            }`}>
              {item.icon}
            </span>
            <span className={`font-medium transition-colors ${
              isActive(item.path) ? "text-white" : "text-gray-400 group-hover:text-white"
            }`}>
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* User Info & Action */}
      <div className="mt-auto w-full pb-6">
        <div className="border-t border-gray-600/50 my-4 mx-4"></div>
        <div className="flex flex-col space-y-3 w-full px-6">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-tighter text-gray-500">Logged in as</span>
            <span className="text-[#adfff8] font-semibold truncate">
              {username || "Administrator"}
            </span>
          </div>
          
          <Link
            to="/admin/home"
            onClick={lnkLogoutClick}
            className="flex items-center justify-center space-x-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-all py-2.5 rounded-lg border border-red-500/20"
          >
            <FaSignOutAlt />
            <span className="text-sm font-bold">Logout</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Menu;