import React, { useState, useEffect } from 'react';
import { fetchSupplier } from '../../services/supplier.service';
import { fetchProduct, fetchImports } from '../../services/product.service';
import isProductPendingInImports from '../../utils/imports';
import { createImport } from '../../services/import.service';
import { createDetail } from '../../services/detail.service';
import Swal from 'sweetalert2';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface ProductType {
  productID: number;
  productName: string;
  stock: number;
  price: number;
  importPrice: number;
  image: string;
  description: string;
  likes: number;
  categoryID: number;
  categoryName?: string;
  unitID: number;
  unitName?: string;
  orderQty: number;
  sku?: string;
}

interface SupplierType {
  supplierID?: number;
  id?: number;
  supplierName: string;
  supplierLastname: string;
  supplierGender: string;
  contact: string;
}

function OrderPage() {
  const [suppliers, setSuppliers] = useState<SupplierType[]>([]);
  const [selectedSupplier, setSelectedSupplier] = useState<number | string | undefined>(undefined);
  const [lowStockItems, setLowStockItems] = useState<ProductType[]>([]);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  
  const userName = localStorage.getItem("username") || "Unknown User";
  const userID = Number(localStorage.getItem("userID"));

  const showSupplier = async () => {
    const data = await fetchSupplier();
    setSuppliers(data);
  }

  const showProduct = async () => {
    try {
      const [productsData, importsData] = await Promise.all([
        fetchProduct(),
        fetchImports()
      ]);

      if (productsData && importsData) {
        const filteredData = productsData
          .filter((item: ProductType) => {
            const isLowStock = item.stock <= 50;
            const isAlreadyOrdered = isProductPendingInImports(item.productName, importsData);
            return isLowStock && !isAlreadyOrdered;
          })
          .map((item: ProductType) => ({ ...item, orderQty: 0 }));

        setLowStockItems(filteredData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    showProduct();
    showSupplier();
  }, [])

  const updateOrderQty = (id: number, delta: number) => {
    setLowStockItems(items =>
      items.map(item => (
        item.productID === id
          ? { ...item, orderQty: Math.max(0, item.orderQty + delta) }
          : item
      ))
    );
  };

  const setOrderQty = (id: number, value: number) => {
    const sanitized = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
    setLowStockItems(items =>
      items.map(item => (
        item.productID === id ? { ...item, orderQty: sanitized } : item
      ))
    );
  };

  const totalCost = lowStockItems.reduce((sum, item) => sum + (item.importPrice * item.orderQty), 0);

  useEffect(() => {
    const failed = lowStockItems
      .filter(item => (item.orderQty + item.stock) <= 50)
      .map(item => `${item.productName} (ສະຕັອກ ${item.stock} + ສັ່ງ ${item.orderQty})`);
    setValidationErrors(failed);
  }, [lowStockItems]);

  // Function ສຳລັບສ້າງ ແລະ ດາວໂຫຼດ PDF
  const generatePDF = (id: number) => {
    const input = document.getElementById('receipt-content');
    if (input) {
      html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Purchase_Order_#${id}.pdf`);
      });
    }
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validationErrors.length > 0) {
      Swal.fire("ຜິດພາດ", `ກະລຸນາສັ່ງໃຫ້ກາຍ 50 ຊິ້ນ: \n${validationErrors.join('\n')}`, "error");
      return;
    }

    if (!selectedSupplier) {
      Swal.fire({ title: "ເຕືອນ", text: "ກະລຸນາເລືອກຜູ້ສະໜອງ", icon: "warning", timer: 1500 });
      return;
    }

    // ດຶງຂໍ້ມູນຜູ້ສະໜອງທີ່ເລືອກເພື່ອເອົາມາໂຊໃນບິນ
    const supplierInfo = suppliers.find(s => (s.supplierID || s.id) === Number(selectedSupplier));
    
    // ກັ່ນຕອງເອົາສະເພາະສິນຄ້າທີ່ມີການສັ່ງຊື້ > 0
    const itemsToOrder = lowStockItems.filter(item => item.orderQty > 0);
    
    if (itemsToOrder.length === 0) {
        Swal.fire("ເຕືອນ", "ກະລຸນາເພີ່ມຈຳນວນສິນຄ້າຢ່າງໜ້ອຍ 1 ລາຍການ", "warning");
        return;
    }

    const result = await createImport(Number(selectedSupplier), userID, totalCost);
    
    if (result) {
      const importID = result.importID;
      
      // ບັນທຶກລາຍລະອຽດແຕ່ລະລາຍການ
      for (const item of itemsToOrder) {
        await createDetail(importID, item.productID, item.orderQty, item.importPrice * item.orderQty);
      }

      // --- ສ້າງ HTML ສຳລັບບິນ (Receipt Template) ---
      const dateNow = new Date().toLocaleString('lo-LA');
      const itemsHtml = itemsToOrder.map(item => `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 10px; text-align: left; font-size: 14px;">
            <div style="font-weight: bold;">${item.productName}</div>
            <div style="font-size: 12px; color: #666;">ID: ${item.productID}</div>
          </td>
          <td style="padding: 10px; text-align: center;">${item.orderQty}</td>
          <td style="padding: 10px; text-align: right;">${new Intl.NumberFormat('lo-LA').format(item.importPrice)}</td>
          <td style="padding: 10px; text-align: right; font-weight: bold;">${new Intl.NumberFormat('lo-LA').format(item.importPrice * item.orderQty)}</td>
        </tr>
      `).join('');

      const receiptHtml = `
        <div id="receipt-content" style="text-align: left; background: #fff; padding: 20px; border-radius: 8px; font-family: 'Noto Sans Lao', sans-serif; width: 550px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="margin: 0; color: #ef4444;">ໃບສັ່ງຊື້ສິນຄ້າ</h2>
                <p style="margin: 0; font-size: 12px; color: #64748b;">PURCHASE ORDER</p>
            </div>
            
            <div style="display: flex; justify-content: space-between; margin-bottom: 20px; border-bottom: 2px solid #ef4444; padding-bottom: 10px;">
                <div>
                    <p style="margin: 0; font-size: 12px; color: #64748b;">ເລກທີບິນ:</p>
                    <p style="margin: 0; font-weight: bold; color: #ef4444;">#IMP-${importID}</p>
                </div>
                <div style="text-align: right;">
                    <p style="margin: 0; font-size: 12px; color: #64748b;">ວັນທີ:</p>
                    <p style="margin: 0; font-weight: bold;">${dateNow}</p>
                </div>
            </div>

            <div style="margin-bottom: 20px; display: flex; gap: 10px;">
                <div style="flex: 1; background: #f8fafc; padding: 10px; border-radius: 8px;">
                    <p style="margin: 0 0 5px 0; font-size: 11px; color: #64748b; font-weight: bold;">ຜູ້ຈັດຊື້:</p>
                    <p style="margin: 0; font-weight: 700;">${userName}</p>
                </div>
                <div style="flex: 1; background: #f8fafc; padding: 10px; border-radius: 8px;">
                    <p style="margin: 0 0 5px 0; font-size: 11px; color: #64748b; font-weight: bold;">ຜູ້ສະໜອງ:</p>
                    <p style="margin: 0; font-weight: 700;">${supplierInfo?.supplierName || 'ບໍ່ລະບຸ'}</p>
                </div>
            </div>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <thead>
                    <tr style="background: #f1f5f9;">
                        <th style="padding: 10px; text-align: left; font-size: 12px;">ລາຍການ</th>
                        <th style="padding: 10px; text-align: center; font-size: 12px;">ຈຳນວນ</th>
                        <th style="padding: 10px; text-align: right; font-size: 12px;">ລາຄາ</th>
                        <th style="padding: 10px; text-align: right; font-size: 12px;">ລວມ</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHtml}
                </tbody>
            </table>

            <div style="background: #1e293b; color: white; padding: 15px; border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: bold;">ມູນຄ່າລວມທັງໝົດ:</span>
                <span style="font-size: 20px; font-weight: 900; color: #f87171;">${new Intl.NumberFormat('lo-LA').format(totalCost)} ₭</span>
            </div>
        </div>
      `;

      Swal.fire({
        title: 'ສັ່ງຊື້ສຳເລັດ',
        icon: 'success',
        html: receiptHtml,
        width: '600px',
        showCancelButton: true,
        confirmButtonText: 'ດາວໂຫຼດ PDF',
        cancelButtonText: 'ປິດ',
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#ef4444',
      }).then((result) => {
        if (result.isConfirmed) {
          generatePDF(importID);
        }
      });

      showProduct(); // Refresh ຂໍ້ມູນ
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans pb-10">
      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ສ່ວນລາຍການສິນຄ້າ (Left Column) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">ລາຍການສິນຄ້າ <span className="text-red-600 underline">ໃກ້ໝົດ</span></h2>
              <p className="text-slate-500 font-medium">ກວດສອບ ແລະ ເພີ່ມສິນຄ້າເພື່ອບໍ່ໃຫ້ຂາດຕອນ</p>
            </div>
            <div className="bg-white border-l-4 border-red-600 px-6 py-3 rounded-xl shadow-sm">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest">ສິນຄ້າທີ່ຕ້ອງຈັດການ</p>
              <p className="text-2xl font-black text-slate-800">{lowStockItems.length} ລາຍການ</p>
            </div>
          </div>

          <div className="grid gap-4">
            {lowStockItems.length === 0 ? (
              <div className="bg-white p-10 rounded-3xl text-center border border-dashed border-slate-300">
                <p className="text-slate-400">ບໍ່ມີສິນຄ້າທີ່ໃກ້ໝົດສະຕັອກໃນຂະນະນີ້</p>
              </div>
            ) : (
              lowStockItems.map((item) => (
                <div key={item.productID} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-6 group hover:border-red-200 hover:shadow-md transition-all duration-300">
                  <div className="relative">
                    <img src={item.image} alt={item.productName} className="w-28 h-28 rounded-2xl object-cover shadow-inner" />
                    {item.stock === 0 && (
                      <span className="absolute -top-2 -left-2 bg-black text-white text-[10px] font-bold px-2 py-1 rounded-lg">OUT OF STOCK</span>
                    )}
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-md uppercase tracking-wider">ID: {item.productID}</span>
                    <h3 className="text-xl font-bold text-slate-800 mt-1 group-hover:text-red-700 transition-colors">{item.productName}</h3>
                    <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
                      <div className="text-sm">
                        <p className="text-slate-400">ສະຕັອກເຫຼືອ</p>
                        <p className="font-bold">{item.stock}</p>
                      </div>
                      <div className="h-8 w-px bg-slate-100"></div>
                      <div className="text-sm">
                        <p className="text-slate-400">ຕົ້ນທຶນ/ຊິ້ນ</p>
                        <p className="font-bold text-slate-700">{new Intl.NumberFormat('lo-LA').format(item.importPrice)} ₭</p>
                      </div>
                      <div className="h-8 w-px bg-slate-100"></div>
                      <div className="text-sm">
                        <p className="text-slate-400">ລາຄາລວມ</p>
                        <p className="font-bold text-green-600">{new Intl.NumberFormat('lo-LA').format(item.importPrice * item.orderQty)} ₭</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center justify-center bg-slate-50 rounded-2xl p-1.5 border border-slate-200">
                      <button onClick={() => updateOrderQty(item.productID, -1)} className="w-10 h-10 rounded-xl flex items-center justify-center bg-white text-slate-600 hover:bg-red-600 hover:text-white transition-all shadow-sm font-bold text-xl">-</button>
                      <input
                        type="number"
                        value={item.orderQty}
                        onChange={(e) => setOrderQty(item.productID, parseInt(e.target.value) || 0)}
                        className="w-14 bg-transparent text-center font-black text-lg text-slate-800 outline-none"
                      />
                      <button onClick={() => updateOrderQty(item.productID, 1)} className="w-10 h-10 rounded-xl flex items-center justify-center bg-white text-slate-600 hover:bg-red-600 hover:text-white transition-all shadow-sm font-bold text-xl">+</button>
                    </div>
                    {(item.orderQty + item.stock) <= 50 && (
                      <p className="mt-2 text-[10px] text-red-600 font-bold text-center italic">ຕ້ອງໃຫ້ລວມ &gt; 50</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ສ່ວນຈັດການສັ່ງຊື້ (Right Column) */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 sticky top-24 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 opacity-50"></div>

            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-red-600 rounded-full"></span>
              ລາຍລະອຽດການສັ່ງຊື້
            </h3>

            <div className="mb-8">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">ເລືອກຜູ້ສະໜອງສິນຄ້າ</label>
              <select
                value={selectedSupplier ?? ''}
                onChange={(e) => setSelectedSupplier(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>--- ເລືອກຜູ້ສະໜອງ ---</option>
                {suppliers.map(sup => (
                  <option key={sup.supplierID || sup.id} value={sup.supplierID || sup.id}>
                    {sup.supplierName} {sup.supplierLastname}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4 border-t border-dashed border-slate-200 pt-6">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>ຈຳນວນລວມທັງໝົດ</span>
                <span className="text-slate-800 font-bold">{lowStockItems.reduce((s, i) => s + i.orderQty, 0)} ຊິ້ນ</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-slate-500 font-medium">ມູນຄ່າລວມ (ຕົ້ນທຶນ)</span>
                <div className="text-right">
                  <p className="text-3xl font-black text-red-600">{new Intl.NumberFormat('lo-LA').format(totalCost)}</p>
                  <p className="text-xs font-bold text-red-400">ກີບ (LAK)</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={lowStockItems.length === 0 || validationErrors.length > 0 || totalCost === 0}
              className="w-full mt-8 bg-gradient-to-br from-red-600 to-red-800 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-red-200 hover:shadow-red-300 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 disabled:grayscale cursor-pointer"
            >
              ຢືນຢັນການສັ່ງສິນຄ້າ
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default OrderPage;