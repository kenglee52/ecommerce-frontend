import React, { useState } from "react";
import Navbar from "../../templates/Navbar";
import Sidebar from "../../templates/Sidebar";
import ProductForm from "../../components/form/ProductForm";
import ProductTable from "../../components/data/ProductTable";
import { ProductProvider } from "../../context/ProductProvider";

function Product() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased">
      <Navbar toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} variant="brand" />
      {isSidebarOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity" onClick={() => setSidebarOpen(false)}></div>
      )}
      <Sidebar isOpen={isSidebarOpen} />
      <main className="pt-16 lg:pl-72 transition-all duration-300">
        <ProductProvider>
          <ProductForm />
          <ProductTable />
        </ProductProvider>
      </main>
    </div>
  );
}

export default Product;
