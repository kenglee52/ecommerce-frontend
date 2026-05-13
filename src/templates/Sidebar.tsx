import React, { useState } from 'react';
import { Home, Settings, ShoppingCart, Inbox, Truck, BarChart2, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
// 1. ກຳນົດ Interface ສຳລັບ Props
interface SidebarProps {
  isOpen: boolean;
}

// 2. ກຳນົດ Interface ສຳລັບໂຄງສ້າງ Menu
interface SubItem {
  label: string;
  to?: string;
}

interface MenuItem {
  title: string;
  icon?: React.ElementType;
  sub?: SubItem[];
  to?: string;
  color?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const navigate = useNavigate();
  // 3. ກຳນົດ Type ໃຫ້ State (ສາມາດເປັນ string ຫຼື null)
  const [openSub, setOpenSub] = useState<string | null>(null);
  

  const toggleSub = (menu: string) => {
    setOpenSub(openSub === menu ? null : menu);
  };

  // helper to make URL-friendly slugs
  const slug = (s: string) =>
    s
      .toString()
      .normalize('NFKD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

  const buildPath = (parent?: string, label?: string) => {
    const p = parent ? slug(parent) : 'admin';
    const l = label ? slug(label) : '';
    return l ? `/${p}/${l}` : `/${p}`;
  };

  const menuItems: MenuItem[] = [
    { title: 'ໜ້າຫຼັກ', icon: Home, to: '/admin/dashboard' },
    {
      title: 'ຈັດການຂໍ້ມູນພື້ນຖານ',
      icon: Settings,
      to: '/admin/base-data',
      sub: [
        { label: 'ຈັດການຂໍ້ມູນຜູ້ໃຊ້', to: '/admin/user' },
        { label: 'ຈັດການຂໍ້ມູນຫົວໜ່ວຍ', to: '/admin/unit' },
        { label: 'ຈັດການຂໍ້ມູນປະເພດ', to: '/admin/category' },
        { label: 'ຈັດການຂໍ້ມູນຜູ້ສະໜອງ', to: '/admin/supplier' },
        { label: 'ຈັດການຂໍ້ມູນສິນຄ້າ', to: '/admin/product' },
      ],
    },
    { title: 'ສັ່ງຊື້', icon: ShoppingCart, to: '/admin/order' },
    { title: 'ນຳເຂົ້າ', icon: Inbox, to: '/admin/import' },
    { title: 'ຈັດສົ່ງ', icon: Truck, to: '/admin/shipping' },
    {
      title: 'ລາຍງານ',
      icon: BarChart2,
      to: '/admin/reports',
      sub: [
        { label: 'ລາຍງານຍອດຂາຍ', to: '/admin/reports/sales' },
        { label: 'ລາຍງານສິນຄ້າ', to: '/admin/reports/products' },
      ],
    },
  ];

  return (
    <aside className={`fixed top-0 left-0 z-40 w-72 h-screen pt-20 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} bg-white border-r border-slate-200 lg:translate-x-0 shadow-xl lg:shadow-none`}>
      <div className="h-full px-4 pb-4 overflow-y-auto bg-white custom-scrollbar">

        {/* Header */}
        <div className="px-3 py-4 mb-4 flex items-center gap-3">
          <div className="bg-gradient-to-br from-red-600 to-red-800 text-white w-10 h-10 flex items-center justify-center rounded-lg font-bold shadow-md">RS</div>
          <div>
            <div className="text-sm font-black text-slate-800">Red Shop</div>
            <div className="text-xs text-slate-400">Admin Panel</div>
          </div>
        </div>

        <ul className="space-y-2 font-medium">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              {item.sub ? (
                <div>
                  <div className={`flex items-center justify-between w-full p-0`}> 
                    <button
                      type="button"
                      onClick={() => { toggleSub(item.title); }}
                      className={`flex items-center justify-between cursor-pointer flex-1 p-3 rounded-xl transition group ${openSub === item.title ? 'bg-red-50 text-red-600' : 'text-slate-700 hover:bg-slate-50'}`}
                      aria-expanded={openSub === item.title}
                    >
                      <div className="flex items-center">
                        <span className="mr-3 text-xl">{item.icon ? (() => {
                          const Icon = item.icon as React.ElementType;
                          return <Icon className="w-5 h-5" />;
                        })() : null}</span>
                        <span className="font-semibold">{item.title}</span>
                      </div>
                      <svg className={`w-3 h-3 transition-transform duration-300 ${openSub === item.title ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 10 6">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
                      </svg>
                    </button>
                  </div>
                  
                  {/* Submenu Animation */}
                  <div className={`overflow-hidden transition-all duration-300 ${openSub === item.title ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <ul className="py-2 ml-6 mt-1 space-y-1 border-l-2 border-red-100">
                      {item.sub.map((sub, sIdx) => (
                        <li key={sIdx}>
                          <Link
                            to={sub.to || buildPath(item.title, sub.label)}
                            onClick={() => { setOpenSub(null); }}
                            className="block p-2 pl-5 text-sm text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link to={item.to || buildPath(undefined, item.title)} className={`flex items-center w-full p-3 rounded-xl transition font-semibold ${item.color || 'text-slate-700 hover:bg-slate-50 hover:text-red-600'}`}>
                  <span className="mr-3 text-xl">{item.icon ? (() => {
                    const Icon = item.icon as React.ElementType;
                    return <Icon className="w-5 h-5" />;
                  })() : null}</span>
                  <span>{item.title}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
        <button onClick={()=>{
          localStorage.removeItem("userID");
          localStorage.removeItem("role");
          localStorage.removeItem("username");
          localStorage.removeItem("tel");
          navigate("/")
        }} className='cursor-pointer bg-gradient-to-r from-red-600 to-red-800 p-3 w-full rounded-lg text-white mt-15'><div className="flex justify-center"><LogOut/>&nbsp;ອອກຈາກລະບົບ</div></button>
      </div>
    </aside>
  );
};

export default Sidebar;