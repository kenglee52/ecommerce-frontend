import { useState, useEffect, useContext } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash,
} from "lucide-react";
import { fetchUser, deleteUser , updateUser} from "../../services/user.service";
import { UserContext } from "../../context/UserProvider";
import Swal from "sweetalert2";
interface UserType {
  userID: number;
  name: string;
  lastname: string;
  gender: string;
  tel: string;
  email: string;
  role: string;
}

function UserTable() {
  const { refresh } = useContext(UserContext);

  const [user, setUser] = useState<UserType[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);


  const itemsPerPage = 5;

  // fetch users
  const showUsers = async () => {
    const userData = await fetchUser();
    setUser(userData);
  };
  const removeUser = (id: number) =>{
      Swal.fire({
        title: "ຢືນຢັນການລຶບ",
        text: "ທ່ານຕ້ອງການລຶບແທ້ຫຼືບໍ?",
        icon: "question",
        showCancelButton: true,
        cancelButtonText: "ຍົກເລີກ",
        confirmButtonText: "ຕົກລົງ"
      }).then(async(result) =>{
         if(result.isConfirmed){
           const deleteSuccess = await deleteUser(id);
           if(deleteSuccess){
             Swal.fire({
               title: "ສຳເລັດ",
               text: "ລຶບສຳເລັດແລ້ວ",
               icon: "success",
               showConfirmButton: false,
               timer: 2500
             });
             showUsers();
           }
         }
      })
  }

const EditUser = (item: any) => {
  Swal.fire({
    title: '<h2 class="text-2xl font-bold text-gray-800">ແກ້ໄຂຂໍ້ມູນຜູ້ໃຊ້</h2>',
    html: `
      <div class="mt-4 text-left">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ຊື່</label>
            <input id="swal-name" class="swal2-input-custom" placeholder="ປ້ອນຊື່..." value="${item.name}">
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ນາມສະກຸນ</label>
            <input id="swal-lastname" class="swal2-input-custom" placeholder="ປ້ອນນາມສະກຸນ..." value="${item.lastname}">
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ເພດ</label>
            <select id="swal-gender" class="swal2-input-custom">
              <option value="">-- ເລືອກເພດ --</option>
              <option value="ຊາຍ" ${item.gender === "ຊາຍ" ? "selected" : ""}>ຊາຍ</option>
              <option value="ຍິງ" ${item.gender === "ຍິງ" ? "selected" : ""}>ຍິງ</option>
            </select>
          </div>

          <div class="flex flex-col">
            <label class="text-sm font-semibold text-gray-600 mb-1">ເບີໂທ</label>
            <input id="swal-tel" class="swal2-input-custom" placeholder="020-xxxx-xxxx" value="${item.tel}">
          </div>

          <div class="flex flex-col md:col-span-2">
            <label class="text-sm font-semibold text-gray-600 mb-1">Email</label>
            <input id="swal-email" type="email" class="swal2-input-custom" placeholder="example@email.com" value="${item.email}">
          </div>

          <div class="flex flex-col md:col-span-2">
            <label class="text-sm font-semibold text-gray-600 mb-1">ສິດຜູ້ໃຊ້ (Role)</label>
            <select id="swal-role" class="swal2-input-custom">
              <option value="">-- ເລືອກສິດ --</option>
              <option value="ແອັດມິນ" ${item.role === "ແອັດມິນ" ? "selected" : ""}>ແອັດມິນ</option>
              <option value="ພະນັກງານຈັດສົ່ງ" ${item.role === "ພະນັກງານຈັດສົ່ງ" ? "selected" : ""}>ພະນັກງານຈັດສົ່ງ</option>
            </select>
          </div>
        </div>
      </div>

      <style>
        .swal2-input-custom {
          width: 100%;
          padding: 0.6rem 0.75rem;
          font-size: 0.95rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          outline: none;
          transition: all 0.2s;
        }
        .swal2-input-custom:focus {
          border-color: #6366f1;
          ring: 2px;
          ring-color: #6366f1;
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
        }
        .swal2-popup {
          padding: 2rem;
          border-radius: 1rem;
        }
      </style>
    `,
    showCancelButton: true,
    confirmButtonText: "ບັນທຶກຂໍ້ມູນ",
    cancelButtonText: "ຍົກເລີກ",
    confirmButtonColor: "#4F46E5", // Indigo 600
    cancelButtonColor: "#9CA3AF", // Gray 400
    focusConfirm: false,
    preConfirm: () => {
      // ດຶງຂໍ້ມູນອອກມາ ແລະ ກວດສອບຄວາມຖືກຕ້ອງເບື້ອງຕົ້ນ
      const name = (document.getElementById("swal-name") as HTMLInputElement).value;
      const lastname = (document.getElementById("swal-lastname") as HTMLInputElement).value;
      const gender = (document.getElementById("swal-gender") as HTMLSelectElement).value;
      const tel = (document.getElementById("swal-tel") as HTMLInputElement).value;
      const email = (document.getElementById("swal-email") as HTMLInputElement).value;
      const role = (document.getElementById("swal-role") as HTMLSelectElement).value;

      if (!name || !lastname || !email) {
        Swal.showValidationMessage("ກະລຸນາປ້ອນຂໍ້ມູນໃຫ້ຄົບຖ້ວນ!");
        return false;
      }

      return { name, lastname, gender, tel, email, role };
    }
  }).then(async (result) => {
    if (result.isConfirmed) {
      const data = result.value;
      const id = item.userID;
      const password = item.password; // ໃຊ້ password ເດີມຕາມ code ຂອງທ່ານ

      try {
        const updateSuccess = await updateUser(
          id, 
          data.name, 
          data.lastname, 
          data.gender, 
          data.tel, 
          data.email, 
          password, 
          data.role
        );

        if (updateSuccess) {
          Swal.fire({
            title: "ສຳເລັດ!",
            text: "ແກ້ໄຂຂໍ້ມູນຜູ້ໃຊ້ຮຽບຮ້ອຍແລ້ວ",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });
          showUsers();
        }
      } catch (error) {
        console.error(error);
        Swal.fire("ຜິດພາດ", "ບໍ່ສາມາດອັບເດດຂໍ້ມູນໄດ້", "error");
      }
    }
  });
};

  useEffect(() => {
    showUsers();
  }, [refresh]);

  // filter
const filtered = user.filter((item) =>
  item.role !== "ລູກຄ້າ" && 
  `${item.name} ${item.lastname} ${item.email} ${item.tel} ${item.gender} ${item.role}`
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

        {/* SEARCH */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500" />
          <input
            type="text"
            placeholder="ຄົ້ນຫາ..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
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
                  <th className="px-6 py-5">ຊື່</th>
                  <th className="px-6 py-5">ເພດ</th>
                  <th className="px-6 py-5">ເບີ</th>
                  <th className="px-6 py-5">ອີເມວ</th>
                  <th className="px-6 py-5 text-center">ສິດທິ</th>
                  <th className="px-6 py-5 text-center">ຈັດການ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50">
                {currentData.map((item) => (
                  <tr key={item.userID} className="hover:bg-indigo-50/30">

                    <td className="px-8 py-5">{item.userID}</td>

                    <td className="px-6 py-5 font-semibold text-slate-700">
                      {item.name} {item.lastname}
                    </td>

                    <td className="px-6 py-5">{item.gender}</td>
                    <td className="px-6 py-5">{item.tel}</td>
                    <td className="px-6 py-5">{item.email}</td>
                    <td className="px-6 py-5 text-center">{item.role}</td>

                    {/* ACTION */}
                    <td className="px-6 py-5 text-center relative">
                       <div className="flex space-x-1.5 justify-center">
                          <button onClick={()=>EditUser(item)} className="text-blue-600 cursor-pointer hover:text-blue-800"><Edit/></button>
                          <button onClick={()=>removeUser(item.userID)} className="text-red-600 cursor-pointer hover:text-red-800"><Trash/></button>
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

          {/* PAGINATION */}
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
  );
}

export default UserTable;