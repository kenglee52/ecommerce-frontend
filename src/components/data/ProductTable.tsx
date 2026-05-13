import { useState, useEffect, useContext } from "react";
import { Search, ChevronLeft, ChevronRight, Edit, Trash } from "lucide-react";
import { fetchProduct, deleteProduct, updateProduct } from "../../services/product.service";
import { fetchCategory } from "../../services/category.service";
import { fetchUnit } from "../../services/unit.service";
import { uploadToCloudinary } from "../../utils/cloudinary";
import { ProductContext } from "../../context/ProductProvider";
import Swal from "sweetalert2";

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
}

function ProductTable() {
  const { refresh } = useContext(ProductContext);

  const [products, setProducts] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [units, setUnits] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const itemsPerPage = 5;

  const showProducts = async () => {
    const data = await fetchProduct();
    setProducts(data || []);
  };

  const removeProduct = (id: number) => {
    Swal.fire({
      title: "ຢືນຢັນການລຶບ",
      text: "ທ່ານຕ້ອງການລຶບແທ້ຫຼືບໍ?",
      icon: "question",
      showCancelButton: true,
      cancelButtonText: "ຍົກເລີກ",
      confirmButtonText: "ຕົກລົງ",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const ok = await deleteProduct(id);
        if (ok) {
          Swal.fire({ title: "ສຳເລັດ", text: "ລຶບສຳເລັດ", icon: "success", timer: 1500, showConfirmButton: false });
          showProducts();
        }
      }
    });
  };

  const EditProduct = (item: any) => {
    // Build option html from loaded categories/units so modal shows names
    const categoryOptions = (categories || [])
      .map((c) => {
        const id = c.categoryID ?? c.id;
        const name = c.categoryName ?? c.name;
        const sel = id === item.categoryID ? 'selected' : '';
        return `<option value="${id}" ${sel}>${name}</option>`;
      })
      .join("");

    const unitOptions = (units || [])
      .map((u) => {
        const id = u.unitID ?? u.id;
        const name = u.unitName ?? u.name;
        const sel = id === item.unitID ? 'selected' : '';
        return `<option value="${id}" ${sel}>${name}</option>`;
      })
      .join("");

    Swal.fire({
      title: '<h2 class="text-2xl font-bold text-gray-800">ແກ້ໄຂຂໍ້ມູນສິນຄ້າ</h2>',
      html: `
      <div class="mt-4 text-left">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ຊື່</label>
            <input id="swal-name" class="swal2-input-custom" placeholder="ປ້ອນຊື່..." value="${item.productName}">
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ໝວດ</label>
            <select id="swal-category" class="swal2-input-custom">${categoryOptions}</select>
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ຫົວໜ່ວຍ</label>
            <select id="swal-unit" class="swal2-input-custom">${unitOptions}</select>
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">stock</label>
            <input id="swal-stock" class="swal2-input-custom" value="${item.stock}">
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">price</label>
            <input id="swal-price" class="swal2-input-custom" value="${item.price}">
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">importPrice</label>
            <input id="swal-importPrice" class="swal2-input-custom" value="${item.importPrice}">
          </div>

          <div class="flex flex-col md:col-span-2">
            <label class="text-sm font-semibold text-gray-600 mb-1">ຮູບພາບ (upload ຫຼື URL)</label>
            <input id="swal-file" type="file" accept="image/*" class="swal2-input-custom" />
            <input id="swal-image" class="swal2-input-custom mt-2" placeholder="or paste image URL" value="${item.image}">
            <img id="swal-preview" src="${item.image}" class="w-28 h-28 object-cover rounded mt-2" />
          </div>

          <div class="flex flex-col md:col-span-2">
            <label class="text-sm font-semibold text-gray-600 mb-1">description</label>
            <textarea id="swal-description" class="swal2-input-custom">${item.description}</textarea>
          </div>

        </div>
      </div>

      <style>
        .swal2-input-custom { width: 100%; padding: 0.6rem 0.75rem; font-size: 0.95rem; border: 1px solid #d1d5db; border-radius: 0.5rem; outline: none; transition: all 0.2s; }
        .swal2-input-custom:focus { border-color: #6366f1; box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2); }
        .swal2-popup { padding: 2rem; border-radius: 1rem; }
      </style>
    `,
      showCancelButton: true,
      confirmButtonText: "ບັນທຶກ",
      cancelButtonText: "ຍົກເລີກ",
      preConfirm: async () => {
        const productName = (document.getElementById("swal-name") as HTMLInputElement).value;
        const categoryID = Number((document.getElementById("swal-category") as HTMLSelectElement).value);
        const unitID = Number((document.getElementById("swal-unit") as HTMLSelectElement).value);
        const stock = Number((document.getElementById("swal-stock") as HTMLInputElement).value);
        const price = Number((document.getElementById("swal-price") as HTMLInputElement).value);
        const importPrice = Number((document.getElementById("swal-importPrice") as HTMLInputElement).value);
        const imageInput = (document.getElementById("swal-image") as HTMLInputElement).value;
        const fileInput = (document.getElementById("swal-file") as HTMLInputElement);
        const description = (document.getElementById("swal-description") as HTMLTextAreaElement).value;

        if (!productName) {
          Swal.showValidationMessage("ກະລຸນາໃສ່ຊື່ສິນຄ້າ");
          return false;
        }

        // If user selected a file, upload it and use returned url. Otherwise use pasted URL or original.
        let finalImage = imageInput || item.image || "";
        if (fileInput && fileInput.files && fileInput.files[0]) {
          try {
            Swal.showLoading();
            const uploadedUrl = await uploadToCloudinary(fileInput.files[0]);
            finalImage = uploadedUrl;
          } catch (err: any) {
            Swal.showValidationMessage(`ອັບໂຫລດຮູບຜິດພາດ: ${err.message || err}`);
            return false;
          } finally {
            Swal.hideLoading();
          }
        }

        return { productName, categoryID, unitID, stock, price, importPrice, image: finalImage, description };
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        const values = result.value;
        const ok = await updateProduct(
          item.productID,
          values.productName,
          values.categoryID,
          values.unitID,
          values.stock,
          values.price,
          values.importPrice,
          values.image,
          values.description
        );
        if (ok) {
          Swal.fire({ title: "ສຳເລັດ", text: "ແກ້ໄຂສຳເລັດ", icon: "success", timer: 1500, showConfirmButton: false });
          showProducts();
        }
      }
    });
  };

  useEffect(() => {
    showProducts();
  }, [refresh]);

  useEffect(() => {
    const load = async () => {
      try {
        const c = await fetchCategory();
        setCategories(c || []);
        const u = await fetchUnit();
        setUnits(u || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const filtered = products.filter((item) =>
    `${item.productName} ${item.categoryName || ""} ${item.unitName || ""} ${item.description}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentData = filtered.slice(start, start + itemsPerPage);

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500" />
          <input type="text" placeholder="ຄົ້ນຫາ..." value={search} onChange={(e)=>{ setSearch(e.target.value); setPage(1); }} className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border-none focus:ring-2 focus:ring-indigo-500/20 outline-none" />
        </div>

        <div className="bg-white rounded-[24px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 text-left text-xs uppercase text-slate-500">
                  <th className="px-8 py-5">#</th>
                  <th className="px-6 py-5">ຊື່ສິນຄ້າ</th>
                  <th className="px-6 py-5">ໝວດ</th>
                  <th className="px-6 py-5">ຫົວໜ່ວຍ</th>
                  <th className="px-6 py-5">ສະຕ໋ອກ</th>
                  <th className="px-6 py-5">ລາຄາ</th>
                  <th className="px-6 py-5 text-center">ຈັດການ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {currentData.map((item) => (
                  <tr key={item.productID} className="hover:bg-indigo-50/30">
                    <td className="px-8 py-5">{item.productID}</td>
                    <td className="px-6 py-5 font-semibold text-slate-700 flex items-center gap-3">
                      <img src={item.image} alt={item.productName} className="w-12 h-12 object-cover rounded" />
                      <div>
                        <div>{item.productName}</div>
                        <div className="text-xs text-slate-400">{item.description?.slice(0,60)}</div>
                      </div>
                    </td>

                    <td className="px-6 py-5">{item.categoryName}</td>
                    <td className="px-6 py-5">{item.unitName}</td>
                    <td className="px-6 py-5">{item.stock}</td>
                    <td className="px-6 py-5">{item.price.toLocaleString("lo-LA")} ກີບ</td>

                    <td className="px-6 py-5 text-center relative">
                      <div className="flex space-x-1.5 justify-center">
                        <button onClick={()=>EditProduct(item)} className="text-blue-600 cursor-pointer hover:text-blue-800"><Edit/></button>
                        <button onClick={()=>removeProduct(item.productID)} className="text-red-600 cursor-pointer hover:text-red-800"><Trash/></button>
                      </div>
                    </td>
                  </tr>
                ))}

                {currentData.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-20 text-slate-400">ບໍ່ພົບຂໍ້ມູນ</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-8 py-5 flex justify-between items-center bg-slate-50/30">
            <p className="text-sm text-slate-500">{currentData.length} / {filtered.length}</p>

            <div className="flex items-center gap-1">
              <button disabled={page === 1} onClick={()=>setPage(page-1)} className="p-2 disabled:opacity-30"><ChevronLeft/></button>

              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={()=>setPage(i+1)} className={`w-8 h-8 rounded ${page === i+1 ? "bg-indigo-600 text-white" : "hover:bg-white"}`}>{i+1}</button>
              ))}

              <button disabled={page === totalPages} onClick={()=>setPage(page+1)} className="p-2 disabled:opacity-30"><ChevronRight/></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductTable;
