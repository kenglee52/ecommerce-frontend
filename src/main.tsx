import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from './App.tsx'
import Login from './pages/Login.tsx';
import Dashboard from './pages/admin/Dashboard.tsx';
import ProtectedRoute from './routes/ProtectedRoute.tsx';
import Register from './pages/Register.tsx';
import User from './pages/admin/User.tsx';
import Unit from './pages/admin/Unit.tsx';
import Category from './pages/admin/Category.tsx';
import Supplier from './pages/admin/Supplier.tsx';
import Product from './pages/admin/Product.tsx';
import Order from './pages/admin/Order.tsx';
import Import from './pages/admin/Import.tsx';
import Shop from './pages/Shop.tsx';
import History from './pages/History.tsx';
import Cart from './pages/Cart.tsx';
import Favorite from './pages/Favorite.tsx';
import Shipping from './pages/admin/Shipping.tsx';
import SalesReport from './pages/admin/SalesReport';
import ProductReport from './pages/admin/ProductReport';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
       <Routes>
          <Route path='/' element={<App/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/admin/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
          <Route path='/admin/user' element={<ProtectedRoute><User/></ProtectedRoute>}></Route>
          <Route path='/admin/unit' element={<ProtectedRoute><Unit/></ProtectedRoute>}></Route>
          <Route path='/admin/category' element={<ProtectedRoute><Category/></ProtectedRoute>}></Route>
          <Route path='/admin/supplier' element={<ProtectedRoute><Supplier/></ProtectedRoute>}></Route>
          <Route path='/admin/product' element={<ProtectedRoute><Product/></ProtectedRoute>}></Route>
          <Route path='/admin/order' element={<ProtectedRoute><Order/></ProtectedRoute>}></Route>
          <Route path='/admin/import' element={<ProtectedRoute><Import/></ProtectedRoute>}></Route>
          <Route path='/shop' element={<ProtectedRoute><Shop/></ProtectedRoute>}></Route>
          <Route path='/history' element={<ProtectedRoute><History/></ProtectedRoute>}></Route>
          <Route path='/cart' element={<ProtectedRoute><Cart/></ProtectedRoute>}></Route>
          <Route path='/favorite' element={<ProtectedRoute><Favorite/></ProtectedRoute>}></Route>
          <Route path='/admin/shipping' element={<ProtectedRoute><Shipping/></ProtectedRoute>}></Route>
           <Route path='/admin/reports/sales' element={<ProtectedRoute><SalesReport/></ProtectedRoute>}></Route>
           <Route path='/admin/reports/products' element={<ProtectedRoute><ProductReport/></ProtectedRoute>}></Route>
       </Routes>
    </BrowserRouter>
  </StrictMode>,
)
