import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  // ຂໍ້ມູນໂປຣຟາຍຮ້ານ
  const shopProfile = {
    name: "Red Shop",
    owner: "ນາງ ວັນທອງລໍ່ ຈື່ປໍ",
    established: "2019",
    category: "ແຟຊັ່ນ & Lifestyle",
    slogan: "ຄຸນນະພາບດີ ລາຄາເປັນກັນເອງ",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* 1. NAVBAR - ສີແດງ */}
      <nav className="bg-red-900 text-white shadow-md fixed w-full z-50 top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <div className="text-2xl font-bold flex items-center gap-2">
            <div className="bg-white text-red-600 p-1 rounded">RS</div>
            Red Shop
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium">
            <a href="#home" className="hover:text-red-200">ໜ້າຫຼັກ</a>
            <a href="#about" className="hover:text-red-200">ກ່ຽວກັບຮ້ານ</a>
            <a href="#contact" className="hover:text-red-200">ຕິດຕໍ່</a>
          </div>

          <div className="hidden md:block">
            <button onClick={()=>navigate("/login")} className="bg-white text-red-600 px-5 py-1.5 rounded-full font-bold hover:bg-red-50 transition">
              ເຂົ້າສູ່ລະບົບ
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-red-800 py-4 px-6 space-y-3 animate-fade-in">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="block hover:text-red-200">ໜ້າຫຼັກ</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="block hover:text-red-200">ກ່ຽວກັບຮ້ານ</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block hover:text-red-200">ຕິດຕໍ່</a>
            <button onClick={()=>navigate("/login")} className="w-full bg-white text-red-700 py-2 rounded-lg font-bold">ເຂົ້າສູ່ລະບົບ</button>
          </div>
        )}
      </nav>

      {/* 2. HERO & SHOP PROFILE SECTION */}
      <section id="home" className="pt-24 pb-12 bg-gradient-to-br from-red-700 via-red-600 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* ສ່ວນຂໍ້ຄວາມ */}
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              ຍິນດີຕ້ອນຮັບສູ່ <br /> <span className="text-yellow-300">Red Shop ອອນລາຍ</span>
            </h1>
            <p className="text-red-100 text-lg md:text-xl max-w-xl mx-auto lg:mx-0">
              ສູນລວມສິນຄ້າຄົບວົງຈອນ ທີ່ເຮົາຕັ້ງໃຈຄັດສັນມາເພື່ອທ່ານໂດຍສະເພາະ.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button onClick={()=>navigate("/login")} className="bg-white cursor-pointer text-red-600 px-8 py-3 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition">ເລືອກຊື້ສິນຄ້າ</button>
              <button onClick={()=>navigate("/register")} className="bg-yellow-300 cursor-pointer text-red-600 px-8 py-3 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition">ສະໝັກສະມາຊິກ</button>
            </div>
          </div>

          {/* ສ່ວນບັດໂປຣຟາຍຮ້ານ (Shop Profile Card) */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl text-slate-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 bg-red-600 text-white px-6 py-2 rounded-bl-3xl font-bold">
              ໂປຣຟາຍຮ້ານ
            </div>
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <img 
                src={shopProfile.image} 
                alt="Profile" 
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-red-100"
              />
              <div className="space-y-2 text-center md:text-left">
                <h2 className="text-3xl font-bold text-red-600">{shopProfile.name}</h2>
                <div className="space-y-1">
                  <p className="flex items-center justify-center md:justify-start gap-2 text-slate-600">
                    <span className="font-bold">ເຈົ້າຂອງ:</span> {shopProfile.owner}
                  </p>
                  <p className="flex items-center justify-center md:justify-start gap-2 text-slate-600">
                    <span className="font-bold">ເປີດມາ:</span> ປີ {shopProfile.established}
                  </p>
                  <p className="flex items-center justify-center md:justify-start gap-2 text-slate-600">
                    <span className="font-bold">ສິນຄ້າ:</span> {shopProfile.category}
                  </p>
                  <p className="mt-3 text-red-500 font-medium italic">"{shopProfile.slogan}"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">ເປັນຫຍັງຕ້ອງເລືອກ Red Shop?</h2>
          <div className="h-1 w-20 bg-red-500 mx-auto mt-2"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "ຄຸນນະພາບດີ", desc: "ສິນຄ້າທຸກຊິ້ນຜ່ານການກວດສອບມາດຕະຖານ.", icon: "⭐" },
            { title: "ຈັດສົ່ງໄວ", desc: "ຈັດສົ່ງທົ່ວປະເທດ ພາຍໃນ 1-2 ວັນ.", icon: "🚀" },
            { title: "ບໍລິການດີ", desc: "ທີມງານແອດມິນພ້ອມຊ່ວຍເຫຼືອ 24 ຊົ່ວໂມງ.", icon: "❤️" }
          ].map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-red-500 hover:-translate-y-2 transition">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CONTACT SECTION */}
      <section id="contact" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl font-bold">ຕິດຕໍ່ພວກເຮົາ</h2>
          <p className="text-slate-400">ສອບຖາມຂໍ້ມູນເພີ່ມເຕີມ ຫຼື ສັ່ງຊື້ສິນຄ້າໄດ້ຜ່ານຊ່ອງທາງລຸ່ມນີ້</p>
          <div className="flex justify-center gap-6">
             <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-bold transition">WhatsApp</button>
             <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-bold transition">Facebook</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-6 text-center text-sm">
        &copy; 2026 Red Shop. All Rights Reserved.
      </footer>
    </div>
  );
};

export default App;