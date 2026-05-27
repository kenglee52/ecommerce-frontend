import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { createReceipt } from '../services/receipt.service';
import { createOrder } from '../services/order.service';
import html2pdf from 'html2pdf.js';
import { baseURL } from '../config/api';

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<any[]>(JSON.parse(localStorage.getItem('cart') || '[]'));
  const [shippingInfo, setShippingInfo] = useState({ name: '', phone: '', company: '', branch: '' });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item =>
      item.productID === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setCart(prev => prev.filter(item => item.productID !== id));
  };

  const exportPDF = (receiptID: string) => {
    const element = document.getElementById('receipt-content');
    if (element) {
      const opt = {
        margin: 10,
        filename: `Receipt-${receiptID}.pdf`,
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
      };
      html2pdf().from(element).set(opt).save();
    } else {
      console.error("ບໍ່ພົບ Element ທີ່ຕ້ອງການສ້າງ PDF");
    }
  };

  const handleCheckout = async () => {
    if (!shippingInfo.company || !shippingInfo.branch) {
      return Swal.fire('ແຈ້ງເຕືອນ', 'ກະລຸນາເລືອກບໍລິສັດຂົນສົ່ງ ແລະ ສາຂາກ່ອນ', 'warning');
    }

    try {
      const res = await createReceipt(Number(localStorage.getItem('userID')), total, `${shippingInfo.company}: ${shippingInfo.branch}`);

      if (res) {
        const receiptID = res.receiptID;
        const currentDate = new Date().toLocaleString('lo-LA');

        for (let i = 0; i < cart.length; i++) {
          await fetch(`${baseURL}/update_stock/${cart[i].productID}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ stock: Number(cart[i].stock) - Number(cart[i].quantity) }),
          });
          await createOrder(Number(cart[i].productID), Number(receiptID), Number(cart[i].quantity), Number(cart[i].price * cart[i].quantity));
        }

        const receiptHTML = `
          <div id="receipt-content" style="font-family: 'Phetsarath OT', sans-serif; padding: 30px; color: #1e293b; text-align: left; background: #fff;">
            <div style="text-align: center; border-bottom: 2px dashed #cbd5e1; padding-bottom: 20px; margin-bottom: 20px;">
              <h2 style="color: #e11d48; margin: 0 0 8px 0; font-size: 24px;">ໃບບິນຊຳລະເງິນ</h2>
              <p style="margin: 0; font-size: 14px; color: #64748b;">ຂໍຂອບໃຈທີ່ໄວ້ວາງໃຈໃຊ້ບໍລິການຂອງພວກເຮົາ</p>
            </div>
            
            <div style="display: flex; justify-content: space-between; margin-bottom: 24px; font-size: 14px; line-height: 1.6;">
              <div>
                <p style="margin: 4px 0;"><strong>ຊື່ລູກຄ້າ:</strong> ${localStorage.getItem('username')}</p>
                <p style="margin: 4px 0;"><strong>ເບີໂທ:</strong> ${localStorage.getItem('tel')}</p>
                <p style="margin: 4px 0;"><strong>ຂົນສົ່ງ:</strong> <span style="color:#0369a1; font-weight:bold;">${shippingInfo.company} (${shippingInfo.branch})</span></p>
              </div>
              <div style="text-align: right;">
                <p style="margin: 4px 0;"><strong>ເລກທີບິນ:</strong> <span style="color:#e11d48;">#${receiptID}</span></p>
                <p style="margin: 4px 0;"><strong>ວັນທີ:</strong> ${currentDate}</p>
              </div>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
              <thead>
                <tr style="background-color: #f1f5f9;">
                  <th style="padding: 12px; text-align: left; border-radius: 8px 0 0 8px;">ລາຍການ</th>
                  <th style="padding: 12px; text-align: center;">ຈຳນວນ</th>
                  <th style="padding: 12px; text-align: right;">ລາຄາ</th>
                  <th style="padding: 12px; text-align: right; border-radius: 0 8px 8px 0;">ລວມ</th>
                </tr>
              </thead>
              <tbody>
                ${cart.map(item => `
                  <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 12px 8px;">${item.productName}</td>
                    <td style="padding: 12px 8px; text-align: center;">${item.quantity}</td>
                    <td style="padding: 12px 8px; text-align: right;">${item.price.toLocaleString()}</td>
                    <td style="padding: 12px 8px; text-align: right; font-weight: 500;">${(item.price * item.quantity).toLocaleString()}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div style="text-align: right; font-size: 18px; padding-top: 10px;">
              <p style="margin: 0;">ຍອດລວມທັງໝົດ: <strong style="color: #e11d48; font-size: 22px;">${total.toLocaleString()} ກີບ</strong></p>
            </div>

            <div style="margin-top: 40px; text-align: center; font-size: 13px; color: #94a3b8;">
              <p>*** ກະລຸນາເກັບໃບບິນນີ້ໄວ້ເປັນຫຼັກຖານໃນການຮັບສິນຄ້າ ***</p>
            </div>
          </div>
        `;

        Swal.fire({
          icon: 'success',
          title: 'ສັ່ງຊື້ສຳເລັດ!',
          html: receiptHTML,
          width: '700px',
          showCancelButton: true,
          confirmButtonText: '📥 ດາວໂຫຼດ PDF',
          cancelButtonText: 'ປິດ',
          confirmButtonColor: '#10b981',
          cancelButtonColor: '#64748b',
          customClass: {
            popup: 'rounded-2xl',
          }
        }).then((result) => {
          if (result.isConfirmed) {
            exportPDF(receiptID);
          }
          localStorage.removeItem('cart');
          setCart([]);
          navigate('/shop');
        });

      }
    } catch (error) {
      Swal.fire('ຜິດພາດ', 'ບໍ່ສາມາດດຳເນີນການໄດ້', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-16 px-4 sm:px-6 lg:px-8 font-lao">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button 
            onClick={() => navigate('/shop')} 
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h2 className="text-3xl text-slate-800 font-bold tracking-tight">
            ກະຕ່າສິນຄ້າ <span className="text-slate-500 text-xl font-normal ml-2">({cart.length} ລາຍການ)</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ລາຍການສິນຄ້າ (Left Column) */}
          <div className="lg:col-span-2 space-y-4">
            {cart.length === 0 ? (
              <div className="bg-white p-16 text-center rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
                <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-700 mb-2">ບໍ່ມີສິນຄ້າໃນກະຕ່າ</h3>
                <p className="text-slate-500 mb-8">ເບິ່ງຄືວ່າທ່ານຍັງບໍ່ໄດ້ເພີ່ມສິນຄ້າໃດໆລົງໃນກະຕ່າເທື່ອ.</p>
                <button 
                  onClick={() => navigate('/shop')} 
                  className="bg-rose-600 text-white px-8 py-3 rounded-full font-medium hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200 flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  ກັບໄປເລືອກຊື້ສິນຄ້າ
                </button>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.productID} className="bg-white p-5 rounded-2xl flex flex-col sm:flex-row gap-5 items-center shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <img src={item.image} className="w-24 h-24 object-cover rounded-xl bg-slate-50" alt={item.productName} />
                  
                  <div className="flex-1 text-center sm:text-left w-full">
                    <h3 className="font-bold text-lg text-slate-800 line-clamp-2">{item.productName}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-2">
                      <p className="text-rose-600 font-semibold">{item.price.toLocaleString()} ກີບ</p>
                      <span className="hidden sm:inline text-slate-300">|</span>
                      <p className="text-slate-500 text-sm">ລວມ: <span className="font-semibold text-slate-700">{(item.price * item.quantity).toLocaleString()} ກີບ</span></p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                    {/* Quantity Control */}
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
                      <button onClick={() => updateQty(item.productID, -1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-md transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/></svg>
                      </button>
                      <span className="font-semibold text-slate-800 w-10 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.productID, 1)} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-200 rounded-md transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                      </button>
                    </div>
                    
                    {/* Remove Button */}
                    <button onClick={() => removeItem(item.productID)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="ລຶບສິນຄ້າ">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ສະຫຼຸບການສັ່ງຊື້ (Right Column) */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
              <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-500"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                ຂໍ້ມູນການຈັດສົ່ງ
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">ບໍລິສັດຂົນສົ່ງ <span className="text-red-500">*</span></label>
                  <select 
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-slate-700 focus:bg-white focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all" 
                    onChange={e => setShippingInfo({ ...shippingInfo, company: e.target.value })}
                    defaultValue=""
                  >
                    <option value="" disabled>-- ເລືອກບໍລິສັດຂົນສົ່ງ --</option>
                    <option value="ຮຸຸ່ງອາລຸນ">ຮຸຸ່ງອາລຸນ</option>
                    <option value="ອານຸສິດ">ອານຸສິດ</option>
                    <option value="ມີໄຊ">ມີໄຊ</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">ສາຂາປາຍທາງ <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    placeholder="ເຊັ່ນ: ສາຂາ ດົງໂດກ, ສາຂາ ປາກເຊ..." 
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-slate-700 focus:bg-white focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all placeholder-slate-400"
                    onChange={e => setShippingInfo({ ...shippingInfo, branch: e.target.value })} 
                  />
                </div>
              </div>
                <div className='mt-3'>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">ບໍລິສັດຂົນສົ່ງ <span className="text-red-500">*</span></label>
                  <select 
                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-slate-700 focus:bg-white focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all" 
                    defaultValue=""
                  >
                    <option value="" disabled>-- ເລືອກທະນາຄານທີ່ຊຳລະເງິນ --</option>
                    <option value="ທະນາຄານການຄ້າຕ່າງປະເທດ">ທະນາຄານການຄ້າຕ່າງປະເທດ</option>
                    <option value="ທະນາຄານສົ່ງເສີມກະສິກຳ">ທະນາຄານສົ່ງເສີມກະສິກຳ</option>
                    <option value="ທະນາຄານພັດທະນາລາວ">ທະນາຄານພັດທະນາລາວ</option>
                  </select>
                </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex justify-between mb-2 items-center text-slate-600">
                  <span>ຍອດລວມ ({cart.length} ລາຍການ):</span>
                  <span className="font-medium">{total.toLocaleString()} ກີບ</span>
                </div>
                <div className="flex justify-between mb-6 items-end">
                  <span className="text-slate-800 font-bold">ລວມທັງໝົດ:</span>
                  <span className="font-black text-2xl text-rose-600">{total.toLocaleString()} ກີບ</span>
                </div>
                
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-rose-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex justify-center items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                  ຢືນຢັນການສັ່ງຊື້
                </button>
                <p className="text-center text-xs text-slate-400 mt-4">
                  ກະລຸນາກວດສອບລາຍການ ແລະ ສາຂາຂົນສົ່ງໃຫ້ຖືກຕ້ອງກ່ອນຢືນຢັນ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;