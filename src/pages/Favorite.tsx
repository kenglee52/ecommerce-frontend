import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { fetchProduct } from '../services/product.service';

interface Product {
  productID: number;
  productName: string;
  stock: number;
  price: number;
  image: string;
  description: string;
  categoryName: string;
}

const Favorite = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<number[]>(JSON.parse(localStorage.getItem('favorites') || '[]'));
  const [cart, setCart] = useState<any[]>(JSON.parse(localStorage.getItem('cart') || '[]'));

  // ດຶງຂໍ້ມູນສິນຄ້າທັງໝົດເພື່ອມາ Filter ເອົາສະເພາະໂຕທີ່ກົດ Like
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

  // Update localStorage ເມື່ອມີການປ່ຽນແປງ
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // ກັ່ນຕອງເອົາສະເພາະສິນຄ້າທີ່ຢູ່ໃນລາຍການ Favorite
  const favoriteProducts = products.filter(p => favorites.includes(p.productID));

  const toggleFavorite = (id: number) => {
    setFavorites(prev => prev.filter(fid => fid !== id));
    // ເຮົາບໍ່ຕ້ອງໃສ່ Logic ເພີ່ມເຂົ້າ ເພາະໜ້ານີ້ມີໄວ້ເພື່ອສະແດງ ແລະ ລຶບອອກເທົ່ານັ້ນ
  };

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
      timer: 1000,
      showConfirmButton: false
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      {/* --- NAVBAR (Copy ມາຈາກ Shop ເພື່ອຄວາມຕໍ່ເນື່ອງ) --- */}
      <nav className="bg-red-900 border-b fixed top-0 w-full z-[60] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/shop')}>
             <div className="bg-red-600 text-white p-1.5 rounded font-bold">RS</div>
             <span className="text-xl font-bold text-white">Red Shop</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/shop')} className="text-white hover:text-red-600 font-medium">ໄປໜ້າຮ້ານຄ້າ</button>
            <button onClick={() => navigate('/cart')} className="relative text-white hover:text-red-600">
              <span className="text-2xl">🛒</span>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* --- CONTENT --- */}
      <main className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <span className="text-red-600">❤️</span> ສິນຄ້າທີ່ຖືກໃຈ
            </h2>
            <p className="text-slate-500">ທັງໝົດ {favoriteProducts.length} ລາຍການ</p>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-dashed border-slate-300">
            <div className="text-6xl mb-4">📑</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">ຍັງບໍ່ມີສິນຄ້າທີ່ຖືກໃຈເທື່ອ</h3>
            <p className="text-slate-500 mb-6">ລອງໄປເບິ່ງສິນຄ້າທີ່ເຈົ້າມັກແລ້ວກົດຮູບຫົວໃຈໄວ້ເດີ້!</p>
            <button 
                onClick={() => navigate('/shop')}
                className="bg-red-600 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition"
            >
                ໄປເລືອກຊື້ສິນຄ້າ
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {favoriteProducts.map((p) => (
              <div key={p.productID} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-lg transition group relative">
                {/* ປຸ່ມລຶບອອກຈາກ Favorite */}
                <button 
                  onClick={() => toggleFavorite(p.productID)}
                  className="absolute top-3 right-3 z-10 p-2 bg-red-50 text-red-600 rounded-full shadow-sm hover:bg-red-600 hover:text-white transition"
                  title="ລຶບອອກ"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </button>
                
                <div className="aspect-square overflow-hidden cursor-pointer">
                  <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt={p.productName} />
                </div>

                <div className="p-4">
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md uppercase font-bold">{p.categoryName}</span>
                  <h3 className="font-bold text-slate-800 truncate mt-2 mb-1">{p.productName}</h3>
                  <p className="text-red-600 font-extrabold text-lg mb-4">{p.price.toLocaleString()} ກີບ</p>
                  
                  <button 
                    onClick={() => addToCart(p)}
                    className="w-full bg-slate-900 text-white py-2.5 rounded-xl font-medium hover:bg-red-600 transition flex items-center justify-center gap-2"
                  >
                    🛒 ເພີ່ມເຂົ້າກະຕ່າ
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorite;