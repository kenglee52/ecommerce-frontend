import React, { useState } from 'react';
import Navbar from '../../templates/Navbar';
import Sidebar from '../../templates/Sidebar';

function Dashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      {/* 1. Navbar */}
      <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} variant="brand" />
      
      {/* 2. Overlay ສຳລັບມືຖື (ກົດເພື່ອປິດ Sidebar) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* 3. Sidebar */}
      <Sidebar isOpen={isSidebarOpen} />
      
      {/* 4. Main Content Area */}
      {/* ໃຊ້ pt-16 ເພື່ອຍູ້ລົງມາຈາກ Navbar ແລະ lg:pl-72 ເພື່ອຍູ້ອອກຈາກ Sidebar ໃນໜ້າຈໍໃຫຍ່ */}
      <main className="pt-16 lg:pl-72 transition-all duration-300">
        <div className="p-6">
          {/* HERO CARD */}
          <div className="bg-gradient-to-br from-red-700 via-red-600 to-black text-white rounded-2xl p-6 shadow-2xl mb-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-extrabold">ຍິນດີຕ້ອນຮັບເຂົ້າສູ່ Red Shop Admin</h1>
                <p className="text-red-100 mt-2">ສະບັບສະແດງສະຖານະລວມແລະລາຍງານດ່ວນ ສໍາລັບການຈັດການຮ້ານ</p>
                <div className="mt-4 flex gap-3">
                  <button className="bg-white text-red-700 px-4 py-2 rounded-full font-bold">ເບິ່ງລາຍງານ</button>
                  <button className="bg-red-600/30 border border-white/20 text-white px-4 py-2 rounded-full">ຕັ້ງຄ່າ</button>
                </div>
              </div>
              <div className="w-40 h-40 bg-white/10 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold">🚀</div>
                  <div className="text-sm text-red-100 mt-1">Sales up</div>
                </div>
              </div>
            </div>
          </div>

          {/* QUICK STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-sm text-slate-400">ຍອດຂາຍມື້ນີ້</div>
              <div className="text-2xl font-bold text-slate-800 mt-2">฿12,430</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-sm text-slate-400">ສັ່ງຊື້ລ່າສຸດ</div>
              <div className="text-2xl font-bold text-slate-800 mt-2">24</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="text-sm text-slate-400">ຜູ້ໃຊ້ໃໝ່ອາທິດນີ້</div>
              <div className="text-2xl font-bold text-slate-800 mt-2">8</div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;