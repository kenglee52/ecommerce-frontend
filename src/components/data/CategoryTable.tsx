import { Search } from "lucide-react"
import { fetchCategory, createCategory, updateCategory, deleteCategory } from "../../services/category.service";
import { useEffect, useState } from "react";
import { Trash, Edit, ChevronRight, ChevronLeft } from "lucide-react";
import Swal from "sweetalert2";
import { deleteUnit } from "../../services/unit.service";
interface CategoryType {
  categoryID: number;
  categoryName: string;
}
function CategoryTable() {
  const [category, setCategory] = useState<CategoryType[]>([]);
   const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);


  const itemsPerPage = 5;
  const showCategory = async () => {
    const categorys = await fetchCategory();
    setCategory(categorys);
  }
  useEffect(() => {
    showCategory();
  }, []);

  const addCategory = () => {
    Swal.fire({
      title: '<span class="text-xl font-bold text-gray-800">ເພີ່ມຫົວໜ່ວຍສິນຄ້າ</span>',
      html: `
      <div class="mt-4 text-left">
        <label for="swal-unit-name" class="block text-sm font-medium text-gray-600 mb-2 ml-1">
          ຊື່ຫົວໜ່ວຍ (ເຊັ່ນ: ກ່ອງ, ແກ້ວ, ອັນ...)
        </label>
        <div class="relative">
          <input 
            id="swal-unit-name" 
            type="text" 
            placeholder="ປ້ອນຫົວໜ່ວຍ..." 
            class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-gray-800"
          />
        </div>
      </div>
      
      <style>
        .swal2-popup {
          padding: 1.5rem;
          border-radius: 1.25rem !important;
        }
        .swal2-actions {
          margin-top: 1.5rem !important;
          width: 100%;
          justify-content: flex-end !important;
          gap: 10px;
        }
        .swal2-confirm {
          padding: 10px 25px !important;
          border-radius: 8px !important;
          font-weight: 600 !important;
        }
        .swal2-cancel {
          padding: 10px 25px !important;
          border-radius: 8px !important;
          font-weight: 600 !important;
        }
      </style>
    `,
      showCancelButton: true,
      confirmButtonText: "ບັນທຶກ",
      cancelButtonText: "ຍົກເລີກ",
      confirmButtonColor: "#4f46e5", // Indigo 600
      cancelButtonColor: "#9ca3af", // Gray 400
      reverseButtons: true, // ເອົາປຸ່ມ 'ຍົກເລີກ' ໄວ້ຊ້າຍ, 'ບັນທຶກ' ໄວ້ຂວາ (ມາດຕະຖານ UX)
      focusConfirm: false,
      preConfirm: () => {
        const unitName = (document.getElementById('swal-unit-name') as HTMLInputElement).value;
        if (!unitName) {
          Swal.showValidationMessage('ກະລຸນາປ້ອນຊື່ຫົວໜ່ວຍກ່ອນ!');
          return false;
        }
        return unitName;
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        const unitValue = result.value;
        const createSuccess = await createCategory(unitValue);
        if (createSuccess) {
          Swal.fire({
            title: "ສຳເລັດ",
            text: "ເພີ່ມສຳເລັດແລ້ວ",
            icon: "success",
            showConfirmButton: false,
            timer: 2500
          });
          showCategory();
        }
      }
    });
  }
   const editCategory = (item: CategoryType) => {
    Swal.fire({
      title: '<span class="text-xl font-bold text-gray-800">ແກ້ໄຂປະເພດສິນຄ້າ</span>',
      html: `
      <div class="mt-4 text-left">
        <label for="swal-unit-name" class="block text-sm font-medium text-gray-600 mb-2 ml-1">
          ຊື່ປະເພດສິນຄ້າ (ເຊັ່ນ: ອາຫານ, ເຄື່ອງດື່ມ...)
        </label>
        <div class="relative">
          <input 
            id="swal-unit-name" 
            type="text" 
            placeholder="ປ້ອນປະເພດສິນຄ້າ..." 
            class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 text-gray-800"
            value=${item.categoryName}
          />
        </div>
      </div>
      
      <style>
        .swal2-popup {
          padding: 1.5rem;
          border-radius: 1.25rem !important;
        }
        .swal2-actions {
          margin-top: 1.5rem !important;
          width: 100%;
          justify-content: flex-end !important;
          gap: 10px;
        }
        .swal2-confirm {
          padding: 10px 25px !important;
          border-radius: 8px !important;
          font-weight: 600 !important;
        }
        .swal2-cancel {
          padding: 10px 25px !important;
          border-radius: 8px !important;
          font-weight: 600 !important;
        }
      </style>
    `,
      showCancelButton: true,
      confirmButtonText: "ບັນທຶກ",
      cancelButtonText: "ຍົກເລີກ",
      confirmButtonColor: "#4f46e5", // Indigo 600
      cancelButtonColor: "#9ca3af", // Gray 400
      reverseButtons: true, // ເອົາປຸ່ມ 'ຍົກເລີກ' ໄວ້ຊ້າຍ, 'ບັນທຶກ' ໄວ້ຂວາ (ມາດຕະຖານ UX)
      focusConfirm: false,
      preConfirm: () => {
        const unitName = (document.getElementById('swal-unit-name') as HTMLInputElement).value;
        if (!unitName) {
          Swal.showValidationMessage('ກະລຸນາປ້ອນຊື່ຫົວໜ່ວຍກ່ອນ!');
          return false;
        }
        return unitName;
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        const unitValue = result.value;
        const updateSuccess = await updateCategory(unitValue, item.categoryID);
        if (updateSuccess) {
          Swal.fire({
            title: "ສຳເລັດ",
            text: "ແກ້ໄຂສຳເລັດແລ້ວ",
            icon: "success",
            showConfirmButton: false,
            timer: 2500
          });
          showCategory();               
        }
      }
    });
  }

  const removeCategory = (id: number) =>{
        Swal.fire({
          title: "ຢືນຢັນການລຶບ",
          text: "ທ່ານຕ້ອງການລຶບແທ້ຫຼືບໍ?",
          icon: "question",
          showCancelButton: true,
          cancelButtonText: "ຍົກເລີກ",
          confirmButtonText: "ຕົກລົງ"
        }).then(async(result) =>{
           if(result.isConfirmed){
             const deleteSuccess = await deleteCategory(id);  
             if(deleteSuccess){
               Swal.fire({
                 title: "ສຳເລັດ",
                 text: "ລຶບສຳເລັດແລ້ວ",
                 icon: "success",
                 showConfirmButton: false,
                 timer: 2500
               });
               showCategory();
             }
           }
        })
    }
      const filtered = category.filter((item) =>
    `${item.categoryName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const currentData = filtered.slice(start, start + itemsPerPage);
  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold">ຟອມຈັດການຂໍ້ມູນປະເພດສິນຄ້າ</h1>
          <button onClick={addCategory} className="p-3 rounded-lg bg-red-700 text-white cursor-pointer hover:scale-95 hover:bg-red-900 transform transition duration-200">ເພີ່ມໃໝ່</button>
        </div>
        {/* SEARCH */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500" />
          <input onChange={(e)=>setSearch(e.target.value)}
            type="text"
            placeholder="ຄົ້ນຫາ..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-sm border-none focus:ring-2 focus:ring-indigo-500/20 outline-none"
          />
        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[24px] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 text-left text-xs uppercase text-slate-500">
                  <th className="px-8 py-5">#</th>
                  <th className="px-6 py-5">ປະເພດສິນຄ້າ</th>
                  <th className="px-6 py-5 text-center">ຈັດການ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {currentData.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-5">{index + 1}</td>
                    <td className="px-6 py-5">{item.categoryName}</td>
                    <td className="px-6 py-5 text-center relative">
                      <div className="flex space-x-1.5 justify-center">
                        <button onClick={() => editCategory(item)} className="text-blue-600 cursor-pointer hover:text-blue-800"><Edit /></button>
                        <button onClick={() => removeCategory(item.categoryID)} className="text-red-600 cursor-pointer hover:text-red-800"><Trash /></button>
                      </div>
                    </td>
                  </tr>

                ))}

                {/* EMPTY STATE */}
                {currentData.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-20 text-slate-400">
                      ບໍ່ພົບຂໍ້ມູນ
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          
          <div className="px-8 py-5 flex justify-between items-center bg-slate-50/30">

            <p className="text-sm text-slate-500">
              {currentData.length} / {filtered.length}
            </p>

            <div className="flex items-center gap-1">

              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="p-2 disabled:opacity-30"
              >
                <ChevronLeft />
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-8 h-8 rounded ${
                    page === i + 1
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-white"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="p-2 disabled:opacity-30"
              >
                <ChevronRight />
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryTable