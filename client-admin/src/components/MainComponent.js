import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Contexts & Responsive
import MyContext from '../contexts/MyContext';
import { Desktop, Tablet } from '../responsive/responsive';

// Components
import Menu from './MenuComponent';
import Home from './HomeComponent';
import Category from './CategoryComponent';
import Product from './ProductComponent';
import Order from './OrderComponent';
import Customer from './CustomerComponent';
import IsTablet from './IsTablet/Index';

const Main = () => {
  const { token } = useContext(MyContext);

  // Kiểm tra quyền truy cập: Nếu chưa có token, chặn không cho vào Dashboard
  if (!token || token === '') {
    return <Navigate to="/admin/login" replace />; 
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 1. GIAO DIỆN DESKTOP */}
      <Desktop>
        <div className="flex">
          {/* Menu Sidebar cố định (Width: 60 - 240px) */}
          <Menu />
          
          {/* Nội dung hiển thị bên phải: ml-60 để tránh bị Menu đè lên */}
          <main className="flex-grow ml-60 p-8 min-h-screen">
            <div className="bg-white shadow-sm rounded-xl p-6 min-h-[calc(100vh-4rem)]">
              <Routes>
                {/* Điều hướng mặc định */}
                <Route path='/admin' element={<Navigate replace to='/admin/home' />} />
                
                {/* Các Route chức năng */}
                <Route path='/admin/home' element={<Home />} />
                <Route path='/admin/category' element={<Category />} />
                <Route path='/admin/product' element={<Product />} />
                <Route path='/admin/order' element={<Order />} />
                <Route path='/admin/customer' element={<Customer />} />
                
                {/* Xử lý khi gõ sai đường dẫn */}
                <Route path='*' element={<Navigate replace to='/admin/home' />} />
              </Routes>
            </div>
          </main>
        </div>
      </Desktop>

      {/* 2. GIAO DIỆN TABLET/MOBILE */}
      <Tablet>
        <IsTablet />
      </Tablet>
    </div>
  );
};

export default Main;