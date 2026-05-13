import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // ຢ່າລືມ import sweetalert2
import { baseURL } from '../config/api';
// import { registerService } from '../../services/auth.service'; // ຖ້າທ່ານມີ service file ສາມາດ import ມາໃຊ້ໄດ້

function Register() {
  const navigate = useNavigate();
  
  // 1. ສ້າງ State ສຳລັບເກັບຂໍ້ມູນຈາກ Form ພ້ອມກຳນົດຄ່າເລີ່ມຕົ້ນ
  const [formData, setFormData] = useState({
    name: '',
    lastname: '',
    gender: 'ຊາຍ', // ຄ່າເລີ່ມຕົ້ນ
    tel: '',
    email: '',
    password: '',
    role: 'ລູກຄ້າ' // ກຳນົດ role ເປັນລູກຄ້າແບບ Default
  });

  // 2. ສ້າງຟັງຊັນສຳລັບຮັບຄ່າການປ່ຽນແປງໃນ Input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // 3. ສ້າງຟັງຊັນສຳລັບຈັດການຕອນກົດປຸ່ມ Submit
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); // ປ້ອງກັນບໍ່ໃຫ້ໜ້າເວັບ Refresh

    try {
      // ສະແດງ Loading...
      Swal.fire({
        title: 'ກຳລັງດຳເນີນການ...',
        text: 'ກະລຸນາລໍຖ້າຈັກໜ້ອຍ',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      // ---------------------------------------------------------
      // ຈຸດນີ້ແມ່ນບ່ອນທີ່ທ່ານຈະເອີ້ນໃຊ້ API ຂອງທ່ານ
      // ຕົວຢ່າງ: const response = await axios.post(`${baseURL}/register`, formData);
      // ຫຼື const response = await registerService(formData);
      // ---------------------------------------------------------
      const res = await fetch(`${baseURL}/users`,{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      })
      if(res.status === 201){
        const resData = await res.json();
        console.log(resData);
      }
      console.log('ຂໍ້ມູນທີ່ຈະສົ່ງໄປ API:', formData); // ເບິ່ງຂໍ້ມູນໃນ Console

      // ຈຳລອງການລໍຖ້າ API 1 ວິນາທີ (ລົບອອກໄດ້ເວລາໃຊ້ຈິງ)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // ແຈ້ງເຕືອນເມື່ອສຳເລັດ
      Swal.fire({
        icon: 'success',
        title: 'ລົງທະບຽນສຳເລັດ!',
        text: 'ຍິນດີຕ້ອນຮັບເຂົ້າສູ່ລະບົບ',
        confirmButtonColor: '#DC2626', // ສີແດງໃຫ້ເຂົ້າກັບ Theme ຂອງທ່ານ
      }).then(() => {
        // ສົ່ງກັບໄປໜ້າ Login ຫຼັງຈາກກົດ OK
        navigate('/login');
      });

    } catch (error) {
      // ແຈ້ງເຕືອນເມື່ອເກີດຂໍ້ຜິດພາດ
      Swal.fire({
        icon: 'error',
        title: 'ເກີດຂໍ້ຜິດພາດ',
        text: 'ບໍ່ສາມາດລົງທະບຽນໄດ້ ກະລຸນາລອງໃໝ່ອີກຄັ້ງ',
        confirmButtonColor: '#DC2626',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-700 via-red-600 to-black flex flex-col justify-center items-center p-4 md:p-8 font-sans relative">
      
      {/* ປຸ່ມກັບຄືນໜ້າຫຼັກ ຫຼື ໜ້າ Login */}
      <button 
        onClick={() => navigate('/')} 
        className="absolute top-6 left-6 text-white flex items-center gap-2 hover:text-red-200 transition font-medium cursor-pointer"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        ກັບຄືນໜ້າຫຼັກ
      </button>

      {/* ກ່ອງ Register */}
      <div className="bg-white w-full max-w-2xl rounded-3xl p-8 md:p-10 shadow-2xl">
        
        {/* ຫົວຂໍ້ */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800">ສ້າງບັນຊີໃໝ່</h2>
          <p className="text-slate-500 mt-2">ລົງທະບຽນເພື່ອເລີ່ມຕົ້ນການຊື້ເຄື່ອງກັບ Red Shop</p>
        </div>

        {/* ຟອມລົງທະບຽນ ພ້ອມ event onSubmit */}
        <form onSubmit={handleRegister} className="space-y-5">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ຊື່ */}
            <div>
              <label className="block text-slate-700 font-bold mb-2">ຊື່</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                  placeholder="ຕົວຢ່າງ: Somsak"
                />
              </div>
            </div>

            {/* ນາມສະກຸນ */}
            <div>
              <label className="block text-slate-700 font-bold mb-2">ນາມສະກຸນ</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input 
                  type="text" 
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                  placeholder="ຕົວຢ່າງ: Keo"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ເພດ */}
            <div>
              <label className="block text-slate-700 font-bold mb-2">ເພດ</label>
              <select 
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50 appearance-none cursor-pointer"
              >
                <option value="ຊາຍ">ຊາຍ</option>
                <option value="ຍິງ">ຍິງ</option>
              </select>
            </div>

            {/* ເບີໂທລະສັບ */}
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
                  name="tel"
                  value={formData.tel}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                  placeholder="ຕົວຢ່າງ: 020-999-8888"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ອີເມວ */}
            <div className="md:col-span-2">
              <label className="block text-slate-700 font-bold mb-2">ອີເມວ</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                  placeholder="vanthong@gmail.com"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* ລະຫັດຜ່ານ */}
            <div className="md:col-span-2">
              <label className="block text-slate-700 font-bold mb-2">ລະຫັດຜ່ານ</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-slate-200 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition bg-slate-50"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {/* ປຸ່ມ Submit */}
          <div className="pt-4">
            <button 
              type="submit" 
              className="w-full bg-red-600 text-white font-bold text-lg py-3.5 rounded-xl shadow-lg hover:bg-red-700 hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer"
            >
              ລົງທະບຽນ
            </button>
          </div>
        </form>

        {/* ສ່ວນລິ້ງໄປໜ້າ Login */}
        <div className="mt-6 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-600">
            ມີບັນຊີແລ້ວແມ່ນບໍ່?{' '}
            <button onClick={() => navigate('/login')} className="text-red-600 font-bold hover:underline cursor-pointer">
              ເຂົ້າສູ່ລະບົບທີ່ນີ້
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;