import { Search, ChevronRight, ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchReceipt } from "../../services/receipt.service"; // ປ່ຽນຊື່ service
import { fetchOrder } from "../../services/order.service";     // ປ່ຽນຊື່ service (ສົມມຸດວ່າມີ)
import { baseURL } from "../../config/api";
import Swal from "sweetalert2";

// 1. ປັບ Interface ຕາມຂໍ້ມູນໃໝ່
interface ReceiptType {
  receiptID: number;
  date: string;
  amount: number;
  userID: number;
  name: string;
  lastname: string;
  email: string;
  tel: string;
  status: string;
  logistic: string;
  totalOrders: number;
  totalQuantity: string;
  products: string;
}

interface OrderType {
  orderID: number;
  quantity: number;
  total: number;
  productID: number;
  productName: string;
  price: number;
  receiptID: number;
  receiptDate: string;
  receiptAmount: number;
  userID: number;
  name: string;
  lastname: string;
}

function ShippingTable() {
  const [receipts, setReceipts] = useState<ReceiptType[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const showReceipts = async () => {
    const data = await fetchReceipt();
    if (data) setReceipts(data);
  };

  useEffect(() => {
    showReceipts();
  }, []);

  // Filter ຕາມ ID ໃບບິນ
  const filtered = receipts.filter((item) =>
    `${item.receiptID}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentData = filtered.slice(start, start + itemsPerPage);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("lo-LA").format(amount);
  };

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

  const handleStatusClick = async (item: ReceiptType) => {
    // ດຶງຂໍ້ມູນ orders ທັງໝົດ (ສົມມຸດໃຊ້ API ທີ່ return ລາຍການ orders)
    const res = await fetch(`${baseURL}/orders`);
    const allOrders: OrderType[] = await res.json();
    
    // ກັ່ນຕອງເອົາສະເພາະສິນຄ້າໃນບິນນີ້
    const productsInReceipt = allOrders.filter((o) => o.receiptID === item.receiptID);

    const productRows = productsInReceipt
      .map((p, index) => `
        <tr style="border-bottom: 1px solid #E2E8F0;">
          <td style="padding: 12px 8px; text-align: left; color: #334155;">${index + 1}. ${p.productName}</td>
          <td style="padding: 12px 8px; text-align: center; color: #475569;">${p.quantity}</td>
          <td style="padding: 12px 8px; text-align: right; color: #475569;">${formatCurrency(p.price)} ₭</td>
          <td style="padding: 12px 8px; text-align: right; font-weight: 600; color: #0F172A;">${formatCurrency(p.total)} ₭</td>
        </tr>
      `).join("");

    const invoiceHTML = `
      <div style="font-family: 'Noto Sans Lao', sans-serif; text-align: left; padding: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #4F46E5; padding-bottom: 15px; margin-bottom: 20px;">
          <div>
            <h2 style="margin: 0; color: #4F46E5; font-size: 24px; font-weight: bold;">ໃບບິນຂາຍສິນຄ້າ</h2>
            <p style="margin: 8px 0 0; color: #64748B; font-size: 14px;">ລະຫັດບິນ: <strong style="color: #334155;">#REC-${item.receiptID}</strong></p>
          </div>
          <div style="text-align: right;">
            <p style="margin: 0; color: #64748B; font-size: 14px;">ວັນທີ: ${formatDate(item.date)}</p>
            <div style="margin-top: 8px;">
              <span style="display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 13px; font-weight: 600; 
                background-color: ${item.status === 'ລໍຖ້າ' ? '#FFFBEB' : '#F0FDF4'}; 
                color: ${item.status === 'ລໍຖ້າ' ? '#D97706' : '#16A34A'};">
                ${item.status || 'ລໍຖ້າການກວດສອບ'}
              </span>
            </div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; margin-bottom: 24px; background: #F8FAFC; padding: 16px; border-radius: 12px; border: 1px solid #E2E8F0;">
          <div style="width: 48%;">
            <p style="margin: 0 0 8px; color: #64748B; font-size: 12px; text-transform: uppercase; font-weight: 600;">ຂໍ້ມູນລູກຄ້າ</p>
            <p style="margin: 0; font-size: 15px; font-weight: 600; color: #1E293B;">${item.name} ${item.lastname}</p>
            <p style="margin: 4px 0 0; font-size: 13px; color: #64748B;">ເບີໂທລະສັບ: ${item.tel}</p>
          </div>
          <div style="width: 48%; padding-left: 16px; border-left: 1px solid #E2E8F0;">
            <p style="margin: 0 0 8px; color: #64748B; font-size: 12px; text-transform: uppercase; font-weight: 600;">ການຈັດສົ່ງ (Logistic)</p>
            <p style="margin: 0; font-size: 14px; color: #1E293B; font-weight: 500;">🚛 ${item.logistic}</p>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
          <thead>
            <tr style="background-color: #F1F5F9;">
              <th style="padding: 12px 8px; text-align: left; font-size: 13px; color: #475569;">ລາຍການ</th>
              <th style="padding: 12px 8px; text-align: center; font-size: 13px; color: #475569;">ຈຳນວນ</th>
              <th style="padding: 12px 8px; text-align: right; font-size: 13px; color: #475569;">ລາຄາ</th>
              <th style="padding: 12px 8px; text-align: right; font-size: 13px; color: #475569;">ລວມ</th>
            </tr>
          </thead>
          <tbody>
            ${productRows || `<tr><td colspan="4" style="text-align:center; padding: 20px;">ບໍ່ມີຂໍ້ມູນ</td></tr>`}
          </tbody>
        </table>

        <div style="display: flex; justify-content: space-between; align-items: center; background: #EEF2FF; padding: 16px 20px; border-radius: 12px;">
          <p style="margin: 0; color: #475569;">ທັງໝົດ: <strong>${item.totalQuantity}</strong> ຊິ້ນ</p>
          <div style="text-align: right;">
            <h3 style="margin: 0; color: #4F46E5; font-size: 24px;">${formatCurrency(item.amount)} ₭</h3>
          </div>
        </div>
      </div>
    `;

    if (item.status === "ລໍຖ້າ" || !item.status) {
      Swal.fire({
        html: invoiceHTML,
        width: 750,
        showCancelButton: true,
        confirmButtonColor: "#10B981",
        cancelButtonColor: "#EF4444",
        confirmButtonText: "✅ ອະນຸມັດການຈັດສົ່ງ",
        cancelButtonText: "ຍົກເລີກ",
        customClass: { popup: "rounded-3xl" },
      }).then((result) => {
        if (result.isConfirmed) {
          (async () => {
            try {
              await fetch(`${baseURL}/update_receipt_status/${item.receiptID}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "ຈັດສົ່ງແລ້ວ" }),
              });

              Swal.fire("ສຳເລັດ!", "ອະນຸມັດການຈັດສົ່ງ ແລະ ຕັດສະຕັອກແລ້ວ", "success");
              showReceipts();
            } catch (error: any) {
              Swal.fire("ຜິດພາດ", "ບໍ່ສາມາດດຳເນີນການໄດ້", "error");
            }
          })();
        }
      });
    } else {
      Swal.fire({
        html: invoiceHTML,
        width: 750,
        showCloseButton: true,
        showConfirmButton: false,
        customClass: { popup: "rounded-3xl" },
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* SEARCH */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="ຄົ້ນຫາລະຫັດໃບບິນ (ID)..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[24px] shadow-sm overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 text-left text-xs uppercase text-slate-500 font-semibold">
                  <th className="px-8 py-5"># ລະຫັດບິນ</th>
                  <th className="px-6 py-5">ວັນທີ</th>
                  <th className="px-6 py-5">ລູກຄ້າ</th>
                  <th className="px-6 py-5">ຍອດລວມ</th>
                  <th className="px-6 py-5 text-center">ສະຖານະ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {currentData.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-5 font-medium text-slate-700">#REC-{item.receiptID}</td>
                    <td className="px-6 py-5 text-slate-600 text-sm">{formatDate(item.date)}</td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-medium text-slate-700">{item.name}</div>
                      <div className="text-xs text-slate-400">{item.tel}</div>
                    </td>
                    <td className="px-6 py-5 text-red-600 font-bold">{formatCurrency(item.amount)} ₭</td>
                    <td className="px-6 py-5 text-center">
                      <button
                        onClick={() => handleStatusClick(item)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          item.status === "ລໍຖ້າ" || !item.status
                            ? "bg-amber-50 text-amber-600 border border-amber-100"
                            : "bg-green-50 text-green-600 border border-green-100"
                        }`}
                      >
                        {item.status || "ລໍຖ້າ"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="px-8 py-5 flex justify-between items-center bg-slate-50/30 border-t">
            <p className="text-sm text-slate-500">
              ສະແດງ {currentData.length} ຈາກ {filtered.length} ລາຍການ
            </p>
            <div className="flex items-center gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="p-2 disabled:opacity-20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {/* Simple Page Numbers */}
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 rounded-lg text-sm ${
                    page === i + 1 ? "bg-indigo-600 text-white" : "text-slate-600"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="p-2 disabled:opacity-20"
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

export default ShippingTable;