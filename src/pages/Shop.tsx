import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { fetchProduct } from '../services/product.service'; // ປ່ຽນ path ຕາມຕົວຈິງ
import { MessageCircleCheckIcon } from 'lucide-react';
// ເລືອກ Interface ໃຫ້ກົງກັບ API
interface Product {
  productID: number;
  productName: string;
  stock: number;
  price: number;
  importPrice: number;
  image: string;
  description: string;
  categoryID: number;
  categoryName: string;
  unitName: string;
}

const Shop = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<any[]>(JSON.parse(localStorage.getItem('cart') || '[]'));
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('favorites') || '[]'));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ທັງໝົດ');
  const [visibleCount, setVisibleCount] = useState(15);
  const [showHeaderMenu, setShowHeaderMenu] = useState(false);

  // ດຶງຂໍ້ມູນຈາກ API
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProduct();
        setProducts(data);
      } catch (error) {
        console.error("Error loading products", error);
      }
    };
    loadProducts();
  }, []);

  // ບັນທຶກ Cart ແລະ Favorite ລົງ LocalStorage ເມື່ອມີການປ່ຽນແປງ
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setShowHeaderMenu(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ກັ່ນຕອງຂໍ້ມູນ
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.productName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = selectedCategory === 'ທັງໝົດ' || p.categoryName === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const categories = ['ທັງໝົດ', ...Array.from(new Set(products.map(p => p.categoryName)))];

  // Logic ເພີ່ມເຂົ້າກະຕ່າ
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productID === product.productID);
      if (existing) {
        return prev.map(item => item.productID === product.productID 
          ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    Swal.fire({
      icon: 'success',
      title: 'ເພີ່ມເຂົ້າກະຕ່າແລ້ວ!',
      text: product.productName,
      showConfirmButton: false,
      timer: 1500
    });
  };

  // Logic ຖືກໃຈ
  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  };

  // ສະແດງລາຍລະອຽດສິນຄ້າ
  const showProductDetail = (product: Product) => {
    Swal.fire({
      title: `<span class="text-2xl font-bold">${product.productName}</span>`,
      html: `
        <div class="text-left">
          <img src="${product.image}" class="w-full h-64 object-cover rounded-xl mb-4 shadow-sm" />
          <p class="text-gray-600 mb-2">${product.description}</p>
          <p class="text-red-600 font-bold text-xl">ລາຄາ: ${product.price.toLocaleString()} ກີບ</p>
          <p class="text-sm text-gray-500">ຄົງເຫຼືອ: ${product.stock} ${product.unitName}</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'ເພີ່ມເຂົ້າກະຕ່າ',
      cancelButtonText: 'ປິດ',
      confirmButtonColor: '#b91c1c',
      customClass: {
        popup: 'rounded-3xl',
        confirmButton: 'rounded-full px-8 py-2'
      }
    }).then((result) => {
      if (result.isConfirmed) addToCart(product);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* --- NAVBAR --- */}
      <nav className="bg-red-900 border-b fixed top-0 w-full z-60 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
             <div className="bg-red-600 text-white p-1.5 rounded font-bold">RS</div>
             <span className="text-xl font-bold text-white hidden sm:block">Red Shop</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative">
            <input 
              type="text" 
              placeholder="ຄົ້ນຫາສິນຄ້າ..." 
              className="w-full bg-slate-100 border-none rounded-full px-5 py-2 focus:ring-2 focus:ring-red-500 outline-none text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-5">
            {/* Mobile toggle (visible on small / iPad) */}
            <button
              onClick={() => setShowHeaderMenu(prev => !prev)}
              className="md:hidden text-white p-2 rounded-md hover:bg-red-800 transition"
              aria-label="Open menu"
            >
              ☰
            </button>

            {/* Desktop / md+ header items */}
            <div className="hidden md:flex items-center gap-5">
              {/* Favorites */}
              <button onClick={() => navigate('/favorite')} className="cursor-pointer relative text-slate-600 hover:text-red-600">
                <span className="text-2xl">❤️</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {favorites.length}
                  </span>
                )}
              </button>
              {/* Cart */}
              <button onClick={() => navigate('/cart')} className="relative text-slate-600 hover:text-red-600">
                <span className="cursor-pointer text-2xl">🛒</span>
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>
              <button className='text-white cursor-pointer' onClick={()=>navigate('/history')}><MessageCircleCheckIcon /></button>
              {/* User Profile */}
              <div className="flex items-center gap-2 border-l pl-4 ml-2">
                <div className="text-right hidden md:block">
                  <p className="text-xs font-bold text-white">{localStorage.getItem("username")}</p>
                  <p className="text-[10px] text-white">Member</p>
                </div>
                <img src="https://cdn-icons-png.flaticon.com/512/8792/8792047.png" className="w-8 h-8 rounded-full border" alt="user" />
                <button onClick={()=>{
                  localStorage.removeItem("userID");
                  localStorage.removeItem("username");
                  localStorage.removeItem("role");
                  localStorage.removeItem("cart");
                  localStorage.removeItem("favorite");
                  localStorage.removeItem("tel");
                  navigate('/')
                }} className='text-white cursor-pointer transition font-bold border rounded-full px-4 py-2 hover:scale-95 transform duration-300 '>ອອກຈາກລະບົບ</button>
              </div>
            </div>
          </div>
        </div>
        {/* Mobile dropdown panel */}
        {showHeaderMenu && (
          <div className="md:hidden absolute right-4 top-16 bg-white shadow-lg rounded-lg p-3 z-50 w-56">
            <div className="flex flex-col gap-3 text-slate-800">
              <button onClick={() => { navigate('/favorite'); setShowHeaderMenu(false); }} className="flex items-center justify-between w-full p-2 rounded hover:bg-slate-100">
                <span className="flex items-center gap-2"><span className="text-xl">❤️</span> ປັກສະຫຼຸບ</span>
                {favorites.length > 0 && <span className="bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">{favorites.length}</span>}
              </button>
              <button onClick={() => { navigate('/cart'); setShowHeaderMenu(false); }} className="flex items-center justify-between w-full p-2 rounded hover:bg-slate-100">
                <span className="flex items-center gap-2"><span className="text-xl">🛒</span> ກະຕ່າ</span>
                {cart.length > 0 && <span className="bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">{cart.reduce((a,b)=>a+b.quantity,0)}</span>}
              </button>
              <button className="w-full text-left p-2 rounded hover:bg-slate-100 flex items-center gap-2"><MessageCircleCheckIcon /> ປະຫວັດການຊື້</button>
              <div className="pt-2 border-t">
                <div className="flex items-center gap-3">
                  <img src="https://cdn-icons-png.flaticon.com/512/8792/8792047.png" className="w-10 h-10 rounded-full border" alt="user" />
                  <div>
                    <p className="text-sm font-bold">{localStorage.getItem("username")}</p>
                    <p className="text-xs text-slate-600">Member</p>
                  </div>
                </div>
                <button onClick={() => {
                  localStorage.removeItem("userID");
                  localStorage.removeItem("username");
                  localStorage.removeItem("role");
                  localStorage.removeItem("cart");
                  localStorage.removeItem("favorite");
                  localStorage.removeItem("tel");
                  setShowHeaderMenu(false);
                  navigate('/');
                }} className="w-full bg-red-600 text-white py-2 rounded mt-3">ອອກຈາກລະບົບ</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* --- CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* --- COVER IMAGE SECTION --- */}
        <div className="relative mb-8 h-52 md:max-h-56 rounded-3xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition duration-500 cursor-pointer group">
          <img 
            src="https://452691.fs1.hubspotusercontent-na1.net/hubfs/452691/W4/China-ecommerce.jpeg" 
            alt="Cover" 
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent"></div>
          {/* Text Content */}
          <div className="absolute inset-0 flex flex-col items-start justify-center p-6 md:p-10">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg animate-in slide-in-from-bottom-8 duration-1000">
              Red Shop
            </h1>
            <p className="text-white text-lg md:text-2xl font-medium drop-shadow-lg animate-in slide-in-from-bottom-8 delay-200 duration-1000">
              ລົດລາຄາຖືກ ສິນຄ້າມີຄຸນນະພາບ
            </p>
          </div>
        </div>
        {/* Category Tabbar */}
        <h1 className="text-2xl font-bold text-red-700 mb-2">ສິນຄ້າທີ່ແນະນຳ</h1>
        <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition shadow-lg font-medium ${
                selectedCategory === cat ? 'bg-red-600 text-white shadow-lg' : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredProducts.slice(0, visibleCount).map((p) => (
            <div key={p.productID} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-xl transition group relative border border-transparent hover:border-red-100">
              <button 
                onClick={() => toggleFavorite(p.productID)}
                className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur rounded-full shadow-md"
              >
                {favorites.includes(p.productID) ? '❤️' : '🤍'}
              </button>
              
              <div className="aspect-square overflow-hidden cursor-pointer" onClick={() => showProductDetail(p)}>
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={p.productName} />
              </div>

              <div className="p-4">
                <h3 className="font-bold text-slate-800 truncate mb-1">{p.productName}</h3>
                <p className="text-red-600 font-extrabold text-lg mb-3">{p.price.toLocaleString()} ກີບ</p>
                <button 
                  onClick={() => addToCart(p)}
                  className="w-full bg-slate-900 text-white py-2 rounded-xl font-medium hover:bg-red-600 transition flex items-center justify-center gap-2"
                >
                  <span>+</span> ເພີ່ມເຂົ້າກະຕ່າ
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < filteredProducts.length && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => setVisibleCount(prev => prev + 15)}
              className="bg-white border-2 border-red-600 text-red-600 px-10 py-3 rounded-full font-bold hover:bg-red-600 hover:text-white transition"
            >
              ເບິ່ງສິນຄ້າເພີ່ມເຕີມ
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Shop;