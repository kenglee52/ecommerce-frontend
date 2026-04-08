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
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
       <Routes>
          <Route path='/' element={<App/>}></Route>
          <Route path='/login' element={<Login/>}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/admin/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
          <Route path='/admin/user' element={<ProtectedRoute><User/></ProtectedRoute>}></Route>
       </Routes>
    </BrowserRouter>
  </StrictMode>,
)
