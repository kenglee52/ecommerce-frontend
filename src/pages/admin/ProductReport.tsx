import React, { useEffect, useState } from "react";
import { getProductSales, exportCSV } from "../../services/report.service";
import Sidebar from "../../templates/Sidebar";
import Navbar from "../../templates/Navbar";

const ProductReport: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
   const [isSidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await getProductSales();
        setData(res);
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
        <div className="max-w-6xl mx-auto space-y-6 p-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">ລາຍງານສິນຄ້າ</h1>
              <div className="flex gap-2">
                <button onClick={() => exportCSV("products.csv", data?.rows || [])} className="px-4 py-2 bg-red-700 text-white rounded">Export CSV</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded shadow">
                <h2 className="font-semibold mb-3">ສິນຄ້າຂາຍດີ (Top Selling)</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left">
                        <th className="py-2">ລຳດับ</th>
                        <th className="py-2">ຊື່</th>
                        <th className="py-2">ຂາຍ</th>
                        <th className="py-2">ລາຍໄດ້ (฿)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.best?.map((r: any, i: number) => (
                        <tr key={i} className="border-t">
                          <td className="py-2">{i + 1}</td>
                          <td className="py-2">{r.name}</td>
                          <td className="py-2">{r.soldQuantity}</td>
                          <td className="py-2">{r.revenue?.toLocaleString?.() || r.revenue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow">
                <h2 className="font-semibold mb-3">ສິນຄ້າບໍ່ຄ່ອຍຂາຍ (Low Selling)</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left">
                        <th className="py-2">ລຳດับ</th>
                        <th className="py-2">ຊື່</th>
                        <th className="py-2">ຂາຍ</th>
                        <th className="py-2">ສະເກັດ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.worst?.map((r: any, i: number) => (
                        <tr key={i} className="border-t">
                          <td className="py-2">{i + 1}</td>
                          <td className="py-2">{r.name}</td>
                          <td className="py-2">{r.soldQuantity}</td>
                          <td className="py-2">{r.stock}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
      </main>
    </div>

  );
};

export default ProductReport;
