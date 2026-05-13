import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth.service';
function Login() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState("");

  const handleLogin = async(e:React.FormEvent) => {
    e.preventDefault();
    let loginSuccess: boolean = await login(phoneNumber, password);
    if(loginSuccess){
         setError("")
         if(localStorage.getItem("role") === "ລູກຄ້າ"){
            navigate("/shop");
         }
         else{
            navigate("/admin/dashboard");
         }
    }
    else{
         setError("ເບີໂທລະສັບ ຫຼື ລະຫັດຜ່ານບໍ່ຖືກຕ້ອງ")
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-700 via-red-600 to-black flex flex-col justify-center items-center p-4 font-sans relative">
      
      {/* ປຸ່ມກັບຄືນໜ້າຫຼັກ */}
      <button 
        onClick={() => navigate('/')} 
        className="absolute top-6 left-6 text-white flex items-center gap-2 hover:text-red-200 transition font-medium"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        ກັບຄືນໜ້າຫຼັກ
      </button>

      {/* ກ່ອງ Login (Card) */}
      <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
        
        {/* ໂລໂກ້ ແລະ ຫົວຂໍ້ */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 text-red-600 rounded-2xl mb-4 text-2xl font-bold border-2 border-red-100">
            RS
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800">ເຂົ້າສູ່ລະບົບ</h2>
          <p className="text-slate-500 mt-2">ຍິນດີຕ້ອນຮັບກັບມາສູ່ Red Shop</p>
        </div>

        {/* ຟອມ Login */}
        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* ຊ່ອງປ້ອນເບີໂທລະສັບ */}
          <div>
            <label className="block text-slate-700 font-bold mb-2">ເບີໂທລະສັບ</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <input 
                type="tel" 
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                placeholder="ຕົວຢ່າງ: 020 9X XX XX XX"
              />
            </div>
          </div>

          {/* ຊ່ອງປ້ອນລະຫັດຜ່ານ */}
          <div>
            <label className="block text-slate-700 font-bold mb-2">ລະຫັດຜ່ານ</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                placeholder="••••••••"
              />
            </div>
            
            {/* ລືມລະຫັດຜ່ານ */}
            <div className="text-right mt-2">
              <button type="button" className="text-sm font-semibold text-red-600 hover:text-red-700 hover:underline">
                ລືມລະຫັດຜ່ານ?
              </button>
            </div>
          </div>

          {/* ປຸ່ມ Submit */}
          <button 
            type="submit" 
            className="w-full bg-red-600 text-white font-bold text-lg py-3.5 rounded-xl shadow-lg hover:bg-red-700 hover:shadow-xl transition-all transform hover:-translate-y-1"
          >
            ເຂົ້າສູ່ລະບົບ
          </button>
        </form>

        {/* ສ່ວນສະໝັກສະມາຊິກ */}
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-600">
            ຍັງບໍ່ມີບັນຊີແມ່ນບໍ່?{' '}
            <a href='/register' className="text-red-600 font-bold hover:underline">
              ສະໝັກສະມາຊິກທີ່ນີ້
            </a>
          </p>
          <p className='text-red-600'>{error}</p>
        </div>

      </div>
    </div>
  );
}

export default Login;