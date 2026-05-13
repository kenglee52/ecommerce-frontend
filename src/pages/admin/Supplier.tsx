import React, { useState } from 'react';
import Navbar from '../../templates/Navbar';
import Sidebar from '../../templates/Sidebar';
import SupplierForm from '../../components/form/SupplierForm';
import SupplierTable from '../../components/data/SupplierTable';
import { SupplierProvider } from '../../context/SupplierProvider';
function Supplier() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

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
        <SupplierProvider>
          {/* ⭐ ທຸກ component ທີ່ໃຊ້ context ຢູ່ນີ້ */}
          <SupplierForm />
          <SupplierTable />
        </SupplierProvider>
      </main>
    </div>
  );
}

export default Supplier;