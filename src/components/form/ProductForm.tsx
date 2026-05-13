import { createProduct } from "../../services/product.service";
import { useState, useContext, useEffect } from "react";
import { Tag, Box, DollarSign, Image, Clipboard } from "lucide-react";
import { ProductContext } from "../../context/ProductProvider";
import Swal from "sweetalert2";
import { fetchCategory } from "../../services/category.service";
import { fetchUnit } from "../../services/unit.service";
import { uploadToCloudinary } from "../../utils/cloudinary";

function ProductForm() {
  const inputClass =
    "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 pl-11 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all";

  const labelClass = "block text-sm font-semibold text-slate-600 mb-1 ml-1";
  const iconClass = "absolute left-3 top-[38px] text-slate-400 w-5 h-5";

  const [productName, setProductName] = useState("");
  const [categoryID, setCategoryID] = useState<number | "">("");
  const [unitID, setUnitID] = useState<number | "">("");
  const [stock, setStock] = useState<number | "">("");
  const [price, setPrice] = useState<number | "">("");
  const [importPrice, setImportPrice] = useState<number | "">("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const [categories, setCategories] = useState<any[]>([]);
  const [units, setUnits] = useState<any[]>([]);
  const [description, setDescription] = useState("");

  const { setRefresh } = useContext(ProductContext);

  const SubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!productName || !categoryID || !unitID) {
      Swal.fire("ຜິດພາດ", "ກະລຸນາປ້ອນຊື່ ແລະ ໝາຍເລກປະເພດ/ຫົວໜ່ວຍ", "warning");
      return;
    }

    try {
      // If user selected a file, upload it to Cloudinary first
      let imageUrl = image;
      if (imageFile) {
        try {
          imageUrl = await uploadToCloudinary(imageFile);
        } catch (err: any) {
          console.error(err);
          Swal.fire("ຜິດພາດ", "ບໍ່ສາມາດອັບໂຫລດຮູບໄດ້", "error");
          return;
        }
      }

      const created = await createProduct(
        productName,
        Number(categoryID),
        Number(unitID),
        Number(stock || 0),
        Number(price || 0),
        Number(importPrice || 0),
        imageUrl,
        description
      );

      if (created) {
        Swal.fire({
          title: "ສຳເລັດ",
          text: "ເພີ່ມສິນຄ້າສຳເລັດ",
          icon: "success",
          showConfirmButton: false,
          timer: 1800,
        });

        setRefresh((prev: boolean) => !prev);

        setProductName("");
        setCategoryID("");
        setUnitID("");
        setStock("");
        setPrice("");
        setImportPrice("");
        setImage("");
        setImageFile(null);
        setPreview(null);
        setDescription("");
      }
    } catch (error) {
      console.error(error);
      Swal.fire("ຜິດພາດ", "ບໍ່ສາມາດເພີ່ມຂໍ້ມູນ", "error");
    }
  };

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

  useEffect(() => {
    if (!imageFile) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(imageFile);
  }, [imageFile]);

  return (
    <div className="p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100">
          <div className="p-8 border-b border-slate-100 flex items-center gap-4">
            <div className="bg-gradient-to-br from-red-600 to-red-800 p-3 rounded-2xl text-white shadow-lg">
              <Tag className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">ເພີ່ມສິນຄ້າ</h2>
              <p className="text-sm text-slate-400">ປ້ອນຂໍ້ມູນສິນຄ້າເພື່ອເພີ່ມໃໝ່</p>
            </div>
          </div>

          <form className="p-8" onSubmit={SubmitForm}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-red-600 rounded"></div>
              <h3 className="font-bold text-slate-700">ຂໍ້ມູນສິນຄ້າ</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
              <div className="relative lg:col-span-4">
                <label className={labelClass}>ຊື່ສິນຄ້າ</label>
                <Tag className={iconClass} />
                <input value={productName} onChange={(e)=>setProductName(e.target.value)} type="text" placeholder="ຊື່ສິນຄ້າ" className={inputClass} />
              </div>


              <div className="relative lg:col-span-2">
                <label className={labelClass}>ໝວດໝູ່</label>
                <Box className={iconClass} />
                <select value={categoryID as any} onChange={(e)=>setCategoryID(Number(e.target.value) || "")} className={inputClass}>
                  <option value="">ເລືອກໝວດໝູ່</option>
                  {categories.map((c) => (
                    <option key={c.categoryID ?? c.id} value={c.categoryID ?? c.id}>
                      {c.categoryName ?? c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative lg:col-span-2">
                <label className={labelClass}>ຫົວໜ່ວຍ</label>
                <Box className={iconClass} />
                <select value={unitID as any} onChange={(e)=>setUnitID(Number(e.target.value) || "")} className={inputClass}>
                  <option value="">ເລືອກຫົວໜ່ວຍ</option>
                  {units.map((u) => (
                    <option key={u.unitID ?? u.id} value={u.unitID ?? u.id}>
                      {u.unitName ?? u.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative lg:col-span-2">
                <label className={labelClass}>ສະຕ໋ອກ</label>
                <Clipboard className={iconClass} />
                <input value={stock as any} onChange={(e)=>setStock(Number(e.target.value) || "")} type="number" placeholder="stock" className={inputClass} />
              </div>

              <div className="relative lg:col-span-2">
                <label className={labelClass}>ລາຄາ</label>
                <DollarSign className={iconClass} />
                <input value={price as any} onChange={(e)=>setPrice(Number(e.target.value) || "")} type="number" placeholder="price" className={inputClass} />
              </div>

              <div className="relative lg:col-span-2">
                <label className={labelClass}>ລາຄານຳເຂົ້າ</label>
                <DollarSign className={iconClass} />
                <input value={importPrice as any} onChange={(e)=>setImportPrice(Number(e.target.value) || "")} type="number" placeholder="importPrice" className={inputClass} />
              </div>

              <div className="relative lg:col-span-4">
                <label className={labelClass}>ຮູບພາບ (upload or URL)</label>
                <Image className={iconClass} />
                <input type="file" accept="image/*" onChange={(e)=>{ if(e.target.files && e.target.files[0]){ setImageFile(e.target.files[0]); setImage(''); } }} className={inputClass} />
                <div className="mt-2">
                  <input value={image} onChange={(e)=>{ setImage(e.target.value); if(e.target.value) { setImageFile(null); setPreview(null); } }} type="text" placeholder="or paste image URL" className="w-full bg-white border border-slate-200 rounded px-3 py-2" />
                  {preview && <img src={preview} alt="preview" className="w-28 h-28 object-cover rounded mt-2" />}
                </div>
              </div>

              <div className="relative lg:col-span-8">
                <label className={labelClass}>ລາຍລະອຽດ</label>
                <textarea value={description} onChange={(e)=>setDescription(e.target.value)} className={inputClass + " h-28 resize-none"} />
              </div>

            </div>

            <div className="flex justify-end gap-4 mt-10 pt-6 border-t border-slate-100">
              <button type="submit" className="px-8 py-3 rounded-xl cursor-pointer bg-gradient-to-r from-red-600 to-red-800 text-white font-semibold shadow-lg hover:shadow-red-300 transition-all active:scale-95">ບັນທຶກ</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductForm;
