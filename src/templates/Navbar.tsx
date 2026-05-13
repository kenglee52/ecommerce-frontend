import React from 'react';

// ກຳນົດ Type ໃຫ້ກັບ Props ຂອງ Navbar
interface NavbarProps {
  toggleSidebar: () => void;
  userName?: string;
  role?: string;
  profileImage?: string;
  variant?: 'brand' | 'light';
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  toggleSidebar, 
  userName = localStorage.getItem("username"), 
  role = localStorage.getItem("role"),
  profileImage = "https://cdn-icons-png.flaticon.com/512/8792/8792047.png",
  variant = 'brand',
  onLogout
}) => {
  const isBrand = variant === 'brand';
  const navClass = isBrand
    ? 'fixed top-0 z-50 w-full bg-red-900 text-white shadow-md'
    : 'fixed top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-200/60 transition-all';

  return (
    <nav className={navClass}>
      <div className="px-4 py-3 lg:px-6">
        <div className="flex items-center justify-between">
          
          {/* Left Side: Logo & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleSidebar} 
              className={`inline-flex items-center p-2 rounded-xl lg:hidden transition-colors active:scale-95 ${isBrand ? 'text-white hover:bg-red-700' : 'text-slate-600 hover:bg-red-50 hover:text-red-600'}`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="bg-gradient-to-br from-red-600 to-red-800 text-white w-9 h-9 flex items-center justify-center rounded-xl font-bold shadow-lg shadow-red-200 group-hover:rotate-6 transition-transform">
                RS
              </div>
              <span className={`text-xl font-black tracking-tight hidden sm:block italic ${isBrand ? 'text-white ml-1' : 'bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600'}`}>
                Red Shop
              </span>
            </div>
          </div>

          {/* Right Side: User Profile & Actions */}
          <div className="flex items-center gap-4">
            {/* Notification Badge (Optional - ເພີ່ມຄວາມຫຼູຫຼາ) */}
            <button className={`p-2 rounded-full transition-all relative ${isBrand ? 'text-red-200 hover:text-white/90 hover:bg-red-700' : 'text-slate-400 hover:text-red-600 hover:bg-red-50'}`}>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>

            <div className="h-8 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>

            {/* Profile Section */}
            <div className="flex items-center gap-3 pl-2 group cursor-pointer">
              <div className="text-right hidden md:block">
                <p className={`text-sm font-bold group-hover:text-red-600 transition-colors ${isBrand ? 'text-white' : 'text-slate-800'}`}>{userName}</p>
                <p className={`text-[11px] font-medium uppercase tracking-wider ${isBrand ? 'text-red-100' : 'text-slate-400'}`}>{role}</p>
              </div>
              <div className="relative">
                <img 
                  className={`w-10 h-10 rounded-xl object-cover border-2 shadow-md transition-all ${isBrand ? 'border-red-700/40 group-hover:shadow-red-800' : 'border-white group-hover:shadow-red-100'}`} 
                  src={profileImage} 
                  alt="User Avatar" 
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
            </div>
            {/* Logout button */}
            {onLogout && (
              <button
                onClick={onLogout}
                className={`ml-3 px-3 py-1 rounded-full font-semibold transition ${isBrand ? 'bg-white text-red-700 hover:bg-red-50' : 'bg-red-600 text-white hover:bg-red-700'}`}
              >
                Logout
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;