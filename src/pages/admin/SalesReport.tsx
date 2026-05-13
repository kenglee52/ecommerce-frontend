import React, { useEffect, useState } from "react";
import { getSalesSummary, exportCSV } from "../../services/report.service";
import Navbar from "../../templates/Navbar";
import Sidebar from "../../templates/Sidebar";
const SalesReport: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const s = await getSalesSummary();
        setSummary(s);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} variant="brand" />
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      <Sidebar isOpen={isSidebarOpen} />
      <main className="pt-16 lg:pl-72 transition-all duration-300">
       <div className="max-w-5xl mx-auto space-y-6 pt-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">ລາຍງານຍອດຂາຍ (Sales Report)</h1>
          <div className="flex gap-2">
            <button onClick={() => exportCSV("sales-by-day.csv", summary?.salesByDay || [])} className="px-4 py-2 bg-red-600 text-white rounded">Export CSV</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-slate-500">ຍອດຂາຍລວມ</div>
            <div className="text-2xl font-bold">฿{summary?.totalSales?.toLocaleString?.() || 0}</div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-slate-500">ຈຳນວນໃບສັ່ງ</div>
            <div className="text-2xl font-bold">{summary?.totalOrders || 0}</div>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-slate-500">ແຖວວັນທີ່ມາ</div>
            <div className="text-2xl font-bold">{summary?.salesByDay?.length || 0}</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="font-semibold mb-3">ຍອດຂາຍຕາມວັນ</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th className="py-2">ວັນທີ</th>
                  <th className="py-2">ຍອດ (฿)</th>
                </tr>
              </thead>
              <tbody>
                {summary?.salesByDay?.map((r: any, i: number) => (
                  <tr key={i} className="border-t">
                    <td className="py-2">{r.day}</td>
                    <td className="py-2">{r.total?.toLocaleString?.() || r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </main>
    </div>
  );
};

export default SalesReport;
