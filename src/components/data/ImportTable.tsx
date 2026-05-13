import { Search } from "lucide-react";
import { fetchImport } from "../../services/import.service";
import { useEffect, useState } from "react";
import { fetchDetail } from "../../services/detail.service";
import { baseURL } from "../../config/api"; // ຖ້າບໍ່ໄດ້ໃຊ້ສາມາດລົບອອກໄດ້
import { Trash, Edit, ChevronRight, ChevronLeft } from "lucide-react";
import Swal from "sweetalert2";

interface ImportType {
  importID: number;
  date: string;
  importAmount: number;
  supplierID: number;
  supplierName: string;
  supplierLastname: string;
  contact: string;
  userID: number;
  userName: string;
  userLastname: string;
  status: string;
  totalItems: number;
  totalQuantity: string;
  products: string;
}

interface DetailType {
  detailID: number;
  importQuantity: number;
  importTotal: number;
  importID: number;
  importDate: string;
  importAmount: number;
  productID: number;
  productName: string;
  importPrice: number;
  supplierName: string;
  supplierLastname: string;
}

function ImportTable() {
  const [Import, setImport] = useState<ImportType[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const itemsPerPage = 5;

  const showImport = async () => {
    const imports = await fetchImport();
    setImport(imports);
  };

  useEffect(() => {
    showImport();
  }, []);

  const filtered = Import.filter((item) =>
    `${item.importID}`.toLowerCase().includes(search.toLowerCase())
  );

  // pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentData = filtered.slice(start, start + itemsPerPage);

  // Helper ຟໍແມັດຕົວເລກໃຫ້ມີຈຸດ
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("lo-LA").format(amount);
  };

  // Helper ຟໍແມັດວັນທີ
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleStatusClick = async (item: ImportType) => {
    const data: DetailType[] = await fetchDetail();
    
    // ດຶງສະເພາະລາຍການສິນຄ້າທີ່ຢູ່ໃນບິນນີ້
    const products = data.filter((dataItem) => dataItem.importID === item.importID);

    // ສ້າງ HTML ສຳລັບລາຍການສິນຄ້າໃນຕາຕະລາງຂອງໃບບິນ
    const productRows = products
      .map(
        (p, index) => `
        <tr style="border-bottom: 1px solid #E2E8F0;">
          <td style="padding: 12px 8px; text-align: left; color: #334155;">${index + 1}. ${p.productName}</td>
          <td style="padding: 12px 8px; text-align: center; color: #475569;">${p.importQuantity}</td>
          <td style="padding: 12px 8px; text-align: right; color: #475569;">${formatCurrency(p.importPrice)} ₭</td>
          <td style="padding: 12px 8px; text-align: right; font-weight: 600; color: #0F172A;">${formatCurrency(p.importTotal)} ₭</td>
        </tr>
      `
      )
      .join("");

    // HTML Template ຂອງໃບບິນ
    const invoiceHTML = `
      <div style="font-family: 'Noto Sans Lao', sans-serif; text-align: left; padding: 10px;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #4F46E5; padding-bottom: 15px; margin-bottom: 20px;">
          <div>
            <h2 style="margin: 0; color: #4F46E5; font-size: 24px; font-weight: bold;">ໃບບິນການສັ່ງຊື້ສິນຄ້າ</h2>
            <p style="margin: 8px 0 0; color: #64748B; font-size: 14px;">ລະຫັດບິນ: <strong style="color: #334155;">#IMP-${item.importID}</strong></p>
          </div>
          <div style="text-align: right;">
            <p style="margin: 0; color: #64748B; font-size: 14px;">ວັນທີ: ${formatDate(item.date)}</p>
            <div style="margin-top: 8px;">
              <span style="display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; 
                background-color: ${item.status === 'ບໍ່ທັນອະນຸມັດ' ? '#FEF2F2' : '#F0FDF4'}; 
                color: ${item.status === 'ບໍ່ທັນອະນຸມັດ' ? '#DC2626' : '#16A34A'};">
                ${item.status}
              </span>
            </div>
          </div>
        </div>

        <!-- Info Section -->
        <div style="display: flex; justify-content: space-between; margin-bottom: 24px; background: #F8FAFC; padding: 16px; border-radius: 12px; border: 1px solid #E2E8F0;">
          <div style="width: 48%;">
            <p style="margin: 0 0 8px; color: #64748B; font-size: 12px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">ຂໍ້ມູນຜູ້ຊື້ (ພະນັກງານ)</p>
            <p style="margin: 0; font-size: 15px; font-weight: 600; color: #1E293B;">${item.userName} ${item.userLastname}</p>
          </div>
          <div style="width: 1px; background: #E2E8F0;"></div>
          <div style="width: 48%; padding-left: 16px;">
            <p style="margin: 0 0 8px; color: #64748B; font-size: 12px; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">ຂໍ້ມູນຜູ້ສະໜອງ</p>
            <p style="margin: 0; font-size: 15px; font-weight: 600; color: #1E293B;">${item.supplierName} ${item.supplierLastname}</p>
            <p style="margin: 4px 0 0; font-size: 13px; color: #64748B;">📞 ${item.contact}</p>
          </div>
        </div>

        <!-- Table Section -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <thead>
            <tr style="background-color: #F1F5F9; border-bottom: 2px solid #CBD5E1;">
              <th style="padding: 12px 8px; text-align: left; font-size: 13px; color: #475569; border-radius: 8px 0 0 8px;">ລາຍການສິນຄ້າ</th>
              <th style="padding: 12px 8px; text-align: center; font-size: 13px; color: #475569;">ຈຳນວນ</th>
              <th style="padding: 12px 8px; text-align: right; font-size: 13px; color: #475569;">ລາຄາ/ໜ່ວຍ</th>
              <th style="padding: 12px 8px; text-align: right; font-size: 13px; color: #475569; border-radius: 0 8px 8px 0;">ລວມເງິນ</th>
            </tr>
          </thead>
          <tbody>
            ${productRows || `<tr><td colspan="4" style="text-align:center; padding: 20px; color:#94A3B8;">ບໍ່ພົບລາຍການສິນຄ້າ</td></tr>`}
          </tbody>
        </table>

        <!-- Footer / Total Section -->
        <div style="display: flex; justify-content: space-between; align-items: center; background: #EEF2FF; padding: 16px 20px; border-radius: 12px;">
          <p style="margin: 0; color: #475569; font-size: 14px;">ຈຳນວນລວມ: <strong style="color: #1E293B; font-size: 16px;">${item.totalQuantity}</strong> ໜ່ວຍ</p>
          <div style="text-align: right;">
            <p style="margin: 0 0 4px; color: #475569; font-size: 13px;">ຍອດຊຳລະທັງໝົດ</p>
            <h3 style="margin: 0; color: #4F46E5; font-size: 24px; font-weight: 800;">${formatCurrency(item.importAmount)} ₭</h3>
          </div>
        </div>
      </div>
    `;

    // ກວດສອບເງື່ອນໄຂເພື່ອສະແດງປຸ່ມທີ່ແຕກຕ່າງກັນ
    if (item.status === "ບໍ່ທັນອະນຸມັດ") {
      Swal.fire({
        html: invoiceHTML,
        width: 750, // ຂະຫຍາຍຄວາມກວ້າງໃຫ້ເໝາະສົມກັບໃບບິນ
        showCancelButton: true,
        confirmButtonColor: "#4F46E5",
        cancelButtonColor: "#EF4444",
        confirmButtonText: "✅ ອະນຸມັດໃບບິນນີ້",
        cancelButtonText: "❌ ຍົກເລີກ",
        customClass: {
          popup: "rounded-3xl", // ມຸມມົນໃຫ້ເບິ່ງທັນສະໄໝ
        },
      }).then((result) => {
        if (result.isConfirmed) {
          (async () => {
            try {
              // ອັບເດດ stock ສໍາລັບທຸກສິນຄ້າໃນໃບບິນນີ້
              for (const p of products) {
                // ດຶງຂໍ້ມູນສິນຄ້າປັດຈຸບັນ
                const prodRes = await fetch(`${baseURL}/products/${p.productID}`);
                if (!prodRes.ok) {
                  throw new Error(`ບໍ່ສາມາດດຶງຂໍ້ມູນສິນຄ້າ ID:${p.productID}`);
                }
                const prodJson = await prodRes.json();
                const currentStock = Number(prodJson.stock ?? 0);
                const addQty = Number(p.importQuantity ?? 0);
                const newStock = currentStock + addQty;

                // ອັບເດດ stock ທີ່ backend ຈະຮັບ
                const updateRes = await fetch(`${baseURL}/update_stock/${p.productID}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ stock: newStock }),
                });

                if (!updateRes.ok) {
                  const text = await updateRes.text();
                  throw new Error(`ອັບເດດ stock ລົ້ມເຫຼວ ID:${p.productID} - ${text}`);
                }
              }

              // (Optional) ອັບເດດສະຖານະຂອງ import ເພື່ອແກ້ໄຂ UI
              try {
                await fetch(`${baseURL}/update_import_status/${item.importID}`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ status: "ອະນຸມັດແລ້ວ" }),
                });
              } catch (e) {
                console.log(e);
              }

              Swal.fire({
                title: "ສຳເລັດ!",
                text: "ອັບເດດສະຕັອກສໍາເລັດ",
                icon: "success",
                confirmButtonColor: "#10B981",
              });

              // ໂຫຼດຂໍ້ມູນໃໝ່ໃນຕາຕະລາງ
              showImport();
            } catch (error: any) {
              Swal.fire({
                title: "ຜິດພາດ",
                text: error?.message || "ເກີດບັນຫາໃນການອັບເດດ",
                icon: "error",
                confirmButtonColor: "#EF4444",
              });
            }
          })();
        }
      });
    } else {
      // ຖ້າອະນຸມັດແລ້ວ ສະແດງໃຫ້ເບິ່ງຊື່ໆ (ບໍ່ມີປຸ່ມອະນຸມັດ)
      Swal.fire({
        html: invoiceHTML,
        width: 750,
        showCloseButton: true,
        showConfirmButton: false, // ເຊື່ອງປຸ່ມ OK
        customClass: {
          popup: "rounded-3xl",
        },
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* SEARCH */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500" />
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="ຄົ້ນຫາລະຫັດບິນ..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border-none focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[24px] shadow-sm overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 text-left text-xs uppercase text-slate-500 font-semibold tracking-wider">
                  <th className="px-8 py-5"># ລະຫັດບິນ</th>
                  <th className="px-6 py-5">ວັນທີ</th>
                  <th className="px-6 py-5">ຈຳນວນເງິນ (₭)</th>
                  <th className="px-6 py-5 text-center">ສະຖານະ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {currentData.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5 font-medium text-slate-700">#IMP-{item.importID}</td>
                    <td className="px-6 py-5 text-slate-600">{formatDate(item.date)}</td>
                    <td className="px-6 py-5 text-slate-600 font-medium">
                      {formatCurrency(item.importAmount)}
                    </td>
                    <td className="px-6 py-5 text-center">
                      <button
                        onClick={() => handleStatusClick(item)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-transform hover:scale-105 active:scale-95 ${
                          item.status === "ບໍ່ທັນອະນຸມັດ"
                            ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-100"
                            : "bg-green-50 text-green-600 hover:bg-green-100 border border-green-100"
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>
                  </tr>
                ))}

                {/* EMPTY STATE */}
                {currentData.length === 0 && (
                  <tr>
                    <td colSpan={4} className="text-center py-20 text-slate-400">
                      <div className="flex flex-col items-center gap-2">
                        <Search className="w-8 h-8 opacity-20" />
                        <p>ບໍ່ພົບຂໍ້ມູນທີ່ທ່ານຄົ້ນຫາ</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="px-8 py-5 flex justify-between items-center bg-slate-50/30 border-t border-slate-50">
            <p className="text-sm text-slate-500 font-medium">
              ສະແດງ {currentData.length} ຈາກທັງໝົດ {filtered.length} ລາຍການ
            </p>

            <div className="flex items-center gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                    page === i + 1
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={page === totalPages || totalPages === 0}
                onClick={() => setPage(page + 1)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImportTable;