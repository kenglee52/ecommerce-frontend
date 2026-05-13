import { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchReceipt } from '../services/receipt.service';
import { fetchOrder } from '../services/order.service';

interface ReceiptType {
  receiptID: number;
  date: string;
  amount: number;
  userID: number;
  name: string;
  lastname: string;
  email: string;
  status: string;
  logistic: string;
  totalOrders: number;
  totalQuantity: string;
  products: string;
  tel: string;
}

interface OrderType {
  orderID: number;
  quantity: number;
  total: number;
  productID: number;
  productName: string;
  price: number;
  receiptID: number;
}

const defaultReceipts: ReceiptType[] = [];
const defaultOrders: OrderType[] = [];

export default function History() {
  const navigate = useNavigate();
  const userIdRaw = localStorage.getItem('userID');
  const userID = userIdRaw ? Number(userIdRaw) : 12; // fallback to demo user
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  const [receiptsState, setReceiptsState] = useState<ReceiptType[]>(defaultReceipts);
  const [ordersState, setOrdersState] = useState<OrderType[]>(defaultOrders);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchReceipt();
        const ord = await fetchOrder();
        if (res && Array.isArray(res)) setReceiptsState(res);
        if (ord && Array.isArray(ord)) setOrdersState(ord);
      } catch (e) {
        console.error('Failed to load receipts/orders', e);
      }
    })();
  }, []);

  const userReceipts = useMemo(() => receiptsState.filter(r => r.userID === userID), [receiptsState, userID]);

  const filtered = userReceipts.filter(r =>
    `${r.receiptID}`.includes(search) ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.products.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const current = filtered.slice(start, start + itemsPerPage);

  const fmt = (n: number) => new Intl.NumberFormat('lo-LA').format(n);
  const fmtDate = (s: string) => new Date(s).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const openReceipt = (r: ReceiptType) => {
    const items = ordersState.filter(o => o.receiptID === r.receiptID);

    const rows = items.map((it, i) => `
      <tr style="border-bottom:1px solid #e6edf3">
        <td style="padding:12px 8px">${i+1}. ${it.productName}</td>
        <td style="padding:12px 8px; text-align:center">${it.quantity}</td>
        <td style="padding:12px 8px; text-align:right">${fmt(it.price)} ₭</td>
        <td style="padding:12px 8px; text-align:right; font-weight:700">${fmt(it.total)} ₭</td>
      </tr>
    `).join('');

    const html = `
      <div style="font-family: 'Noto Sans Lao', sans-serif; text-align:left; padding:12px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <h3 style="margin:0; color:#111827">ບິນ #${r.receiptID}</h3>
            <div style="color:#6b7280; font-size:13px">${r.name} ${r.lastname} • ${r.tel}</div>
          </div>
          <div style="text-align:right">
            <div style="color:#6b7280; font-size:13px">${fmtDate(r.date)}</div>
            <div style="margin-top:6px; font-weight:800; color:#0f172a">${r.status}</div>
          </div>
        </div>

        <table style="width:100%; border-collapse:collapse; margin-bottom:12px;">
          <thead>
            <tr style="background:#f8fafc; border-bottom:1px solid #e6edf3">
              <th style="text-align:left; padding:8px">ລາຍການ</th>
              <th style="text-align:center; padding:8px">ຈຳນວນ</th>
              <th style="text-align:right; padding:8px">ລາຄາ</th>
              <th style="text-align:right; padding:8px">ລວມ</th>
            </tr>
          </thead>
          <tbody>
            ${rows || `<tr><td colspan="4" style="text-align:center; padding:16px; color:#94A3B8">ບໍ່ພົບລາຍການ</td></tr>`}
          </tbody>
        </table>

        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; background:#fff7ed; border-radius:8px;">
          <div>ຈຳນວນລວມ: <strong>${r.totalQuantity}</strong></div>
          <div style="text-align:right"><div style="color:#6b7280; font-size:12px">ລວມ</div><div style="font-weight:900; color:#b91c1c">${fmt(r.amount)} ₭</div></div>
        </div>
      </div>
    `;

    Swal.fire({ html, width:760, showCloseButton:true, confirmButtonText: 'ປິດ', customClass:{popup:'rounded-3xl'} });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <nav className="bg-red-900 border-b fixed top-0 w-full z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/shop')} className="text-white cursor-pointer hover:text-white">⬅ ກັບສູ່ຮ້ານ</button>
            <h1 className="text-lg font-bold text-white">ປະຫວັດການຊື້</h1>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
         <div className="w-full mb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input onChange={(e)=>{ setSearch(e.target.value); setPage(1); }} className="w-full pl-10 pr-3 py-2 rounded-md border bg-white" placeholder="ຄົ້ນຫາບິນ, ຊື່, ສິນຄ້າ..." />
            </div>
          </div>
        <div className="bg-white rounded-2xl shadow overflow-hidden border border-slate-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 text-left text-xs uppercase text-slate-500 font-semibold tracking-wider">
                  <th className="px-6 py-4"># ລະຫັດ</th>
                  <th className="px-6 py-4">ວັນທີ</th>
                  <th className="px-6 py-4 text-center">ສະຖານະ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {current.map(r => (
                  <tr key={r.receiptID} className="hover:bg-slate-50/50 transition-colors cursor-pointer" onClick={() => openReceipt(r)}>
                    <td className="px-6 py-4">#{r.receiptID}</td>
                    <td className="px-6 py-4">{fmtDate(r.date)}</td>
                    <td className="px-6 py-4 text-center"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${r.status==='ລໍຖ້າ' ? 'bg-yellow-50 text-yellow-700' : 'bg-green-50 text-green-700'}`}>{r.status}</span></td>
                  </tr>
                ))}

                {current.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center py-20 text-slate-400">
                      <div className="flex flex-col items-center gap-2">
                        <Search className="w-10 h-10 opacity-20" />
                        <p>ບໍ່ພົບບິນ</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 flex items-center justify-between bg-slate-50/30 border-t border-slate-50">
            <div className="text-sm text-slate-500">ສະແດງ {current.length} ຈາກ {filtered.length} ບິນ</div>
            <div className="flex items-center gap-2">
              <button disabled={page===1} onClick={()=>setPage(page-1)} className="p-2 rounded-lg disabled:opacity-40"><ChevronLeft className="w-4 h-4"/></button>
              {[...Array(totalPages)].map((_,i)=> (
                <button key={i} onClick={()=>setPage(i+1)} className={`w-8 h-8 rounded-lg ${page===i+1 ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200'}`}>{i+1}</button>
              ))}
              <button disabled={page===totalPages||totalPages===0} onClick={()=>setPage(page+1)} className="p-2 rounded-lg disabled:opacity-40"><ChevronRight className="w-4 h-4"/></button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
