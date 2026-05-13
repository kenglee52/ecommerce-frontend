import React, { useEffect, useState } from 'react';
import Navbar from '../../templates/Navbar';
import Sidebar from '../../templates/Sidebar';
import { getSalesSummary } from '../../services/report.service';
import { fetchUser } from '../../services/user.service';

// chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function Dashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [totalSales, setTotalSales] = useState<number>(0);
  const [totalOrders, setTotalOrders] = useState<number>(0);
  const [todaySales, setTodaySales] = useState<number>(0);
  const [todayOrders, setTodayOrders] = useState<number>(0);
  const [totalCustomers, setTotalCustomers] = useState<number>(0);
  const [chartData, setChartData] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await getSalesSummary();
        // res: { totalOrders, totalSales, salesByDay, orders }
        setTotalSales(Number(res.totalSales || 0));
        setTotalOrders(Number(res.totalOrders || 0));

        const today = new Date().toISOString().slice(0, 10);
        const salesByDay: { day: string; total: number }[] = res.salesByDay || [];

        const todayEntry = salesByDay.find((s) => s.day === today);
        setTodaySales(todayEntry ? Number(todayEntry.total || 0) : 0);

        // ຄິດໄລ່ອໍເດີ້ຂອງມື້ນີ້ ໂດຍການກັ່ນຕອງວັນທີ
        const todaysOrders = (res.orders || []).filter((o: any) => {
          const candidates = [
            o.createdAt, o.date, o.orderDate, o.orderdate,
            o.created_at, o.updatedAt, o.timestamp, o.order_date,
            o.dateOrder, o.receiptDate, o.receipt?.createdAt,
            o.receipt?.date, o.receipt?.created_at, o.receipt?.receiptDate,
            o.created,
          ];
          for (const c of candidates) {
            if (c == null) continue;
            let d: Date | null = null;
            if (typeof c === 'number') {
              const ts = String(c).length <= 10 ? c * 1000 : c;
              const dd = new Date(ts);
              if (!isNaN(dd.getTime())) d = dd;
            }
            if (typeof c === 'string') {
              const dd = new Date(c);
              if (!isNaN(dd.getTime())) d = dd;
            }
            if (d) {
              if (d.toISOString().slice(0, 10) === today) return true;
            }
          }
          return false;
        });
        setTodayOrders(todaysOrders.length);

        // ຂໍ້ມູນລູກຄ້າ
        const users = await fetchUser();
        setTotalCustomers((users || []).length || 0);

        // ກຽມຂໍ້ມູນສຳລັບກຣາຟ
        const labels = salesByDay.map((s) => s.day);
        const dataPoints = salesByDay.map((s) => Number(s.total || 0));

        setChartData({
          labels,
          datasets: [
            {
              label: 'ຍອດຂາຍ (₭)',
              data: dataPoints,
              fill: true,
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              borderColor: 'rgba(239, 68, 68, 1)',
              borderWidth: 3, // ເພີ່ມຄວາມໜາຂອງເສັ້ນ
              tension: 0.5, // ປັບໃຫ້ເສັ້ນໂຄ້ງງາມ (0.0 ເປັນເສັ້ນຊື່, 0.5 ເປັນເສັ້ນໂຄ້ງມົນ)
              pointRadius: 0, // ເຊື່ອງຈຸດໄວ້ເພື່ອໃຫ້ເສັ້ນເບິ່ງສະອາດຕາ
              pointHitRadius: 10, // ພື້ນທີ່ຕອບສະໜອງຕອນເອົາເມົາສ໌ໄປໃກ້
              pointBackgroundColor: '#ef4444',
              pointBorderColor: '#ffffff',
              pointHoverRadius: 6, // ຂະໜາດຈຸດຕອນ Hover
              pointHoverBorderWidth: 2,
            },
          ],
        });
      } catch (err: any) {
        console.error(err);
        setError(err?.message || 'ເກີດຂໍ້ຜິດພາດໃນການໂຫຼດຂໍ້ມູນ');
      } finally {
        setLoading(false);
      }
    };

    load();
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

      <main className="pt-20 lg:pl-72 pb-10 transition-all duration-300">
        <div className="p-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">ພາບລວມແດຊບອດ</h1>
              <p className="text-slate-500 mt-1">ຕິດຕາມຍອດຂາຍ ແລະ ຂໍ້ມູນສຳຄັນຂອງ Red Shop</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 text-sm text-slate-500 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              ອັບເດດລ່າສຸດ: <span className="font-medium text-slate-700">{new Date().toLocaleString('lo-LA')}</span>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg flex items-center gap-3 shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {error}
            </div>
          )}

          {/* ບັດຂໍ້ມູນສະຫຼຸບ (Stats Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Card 1: Total Sales */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-red-600 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 bg-red-50 w-24 h-24 rounded-full group-hover:scale-110 transition duration-300"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start">
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">ຍອດຂາຍທັງໝົດ</div>
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-800 mt-4">₭{totalSales.toLocaleString()}</div>
                <div className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                  <span className="text-red-600 font-medium">ຄຳສັ່ງຊື້ທັງໝົດ:</span> {totalOrders} ລາຍການ
                </div>
              </div>
            </div>

            {/* Card 2: Today Sales */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-red-500 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
               <div className="absolute -right-4 -top-4 bg-red-50 w-24 h-24 rounded-full group-hover:scale-110 transition duration-300"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start">
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">ຍອດຂາຍມື້ນີ້</div>
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-800 mt-4">₭{todaySales.toLocaleString()}</div>
                <div className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                  <span className="text-red-600 font-medium">ຄຳສັ່ງຊື້ມື້ນີ້:</span> {todayOrders} ລາຍການ
                </div>
              </div>
            </div>

            {/* Card 3: Total Customers */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-red-400 hover:-translate-y-1 transition duration-300 relative overflow-hidden group">
               <div className="absolute -right-4 -top-4 bg-red-50 w-24 h-24 rounded-full group-hover:scale-110 transition duration-300"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start">
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">ຜູ້ໃຊ້ທັງໝົດ</div>
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </div>
                </div>
                <div className="text-3xl font-extrabold text-slate-800 mt-4">{totalCustomers.toLocaleString()} <span className="text-lg text-slate-500 font-normal">ຄົນ</span></div>
                <div className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                  <span className="text-red-500 font-medium">ລວມທັງໝົດຜູ້ໃຊ້ລະບົບນີ້</span>
                </div>
              </div>
            </div>

            {/* Card 4: System Status */}
            <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg border-b-4 border-slate-900 hover:-translate-y-1 transition duration-300 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div className="text-sm font-semibold text-slate-300 uppercase tracking-wider">ສະຖານະລະບົບ</div>
                  <div className="bg-slate-700 text-slate-300 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
                  </div>
                </div>
                <div className="text-3xl font-extrabold mt-4">Red Shop</div>
              </div>
              <div className="text-sm mt-4 flex items-center gap-2">
                {loading ? (
                  <><span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span> ກຳລັງໂຫຼດຂໍ້ມູນ...</>
                ) : (
                  <><span className="w-2 h-2 rounded-full bg-green-400"></span> ລະບົບພ້ອມໃຊ້ງານ</>
                )}
              </div>
            </div>
          </div>

          {/* ກຣາຟສະແດງແນວໂນ້ມ */}
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800">ແນວໂນ້ມຍອດຂາຍ</h2>
                <p className="text-sm text-slate-500 mt-1">ສະແດງສະຖິຕິຍອດຂາຍຕາມມື້ ໃນຮູບແບບກຣາຟເສັ້ນ</p>
              </div>
              <button className="mt-3 sm:mt-0 bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-bold transition">
                ເບິ່ງລາຍງານເຕັມ
              </button>
            </div>

            <div className="w-full relative rounded-xl border border-slate-50 bg-slate-50/50 p-4">
              {loading ? (
                <div className="h-72 flex flex-col items-center justify-center text-slate-400 gap-3">
                  <svg className="w-8 h-8 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>ກຳລັງໂຫຼດຂໍ້ມູນກຣາຟ...</span>
                </div>
              ) : chartData && chartData.labels && chartData.labels.length > 0 ? (
                <div className="h-72">
                  <Line
                    data={chartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'top' as const, labels: { font: { family: 'sans-serif' } } },
                        tooltip: { 
                          mode: 'index', 
                          intersect: false, 
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          padding: 12,
                          titleFont: { size: 14 },
                          bodyFont: { size: 14 },
                        },
                      },
                      scales: {
                        x: { 
                          grid: { display: false },
                          ticks: {
                            autoSkip: true, // ໃຫ້ຂ້າມວັນທີຖ້າມັນຖີ່ເກີນໄປ
                            maxTicksLimit: 15, // ສະແດງສູງສຸດ 15 ວັນໃນໜ້າຈໍດຽວເພື່ອບໍ່ໃຫ້ແອອັດ
                            maxRotation: 45, // ອຽງຕົວໜັງສືເພື່ອໃຫ້ສະແດງໄດ້ຫຼາຍຂຶ້ນ
                            minRotation: 0,
                          }
                        },
                        y: { 
                          beginAtZero: true,
                          ticks: { callback: (value: any) => `₭${value.toLocaleString()}` }, // ເພີ່ມ .toLocaleString()
                          border: { dash: [4, 4] },
                          grid: { color: 'rgba(0, 0, 0, 0.05)' }
                        },
                      },
                      interaction: { mode: 'nearest', axis: 'x', intersect: false },
                    }}
                  />
                </div>
              ) : (
                <div className="h-72 flex flex-col items-center justify-center text-slate-400 gap-2">
                  <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  <span>ບໍ່ມີຂໍ້ມູນສຳລັບກຣາຟໃນຊ່ວງເວລານີ້</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
export default Dashboard;