import { useState, useEffect, useContext } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Edit,
  Trash,
} from "lucide-react";
import { fetchUser, deleteUser } from "../../services/user.service";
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
  const [openId, setOpenId] = useState<number | null>(null);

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

  useEffect(() => {
    showUsers();
  }, [refresh]);

  // filter
  const filtered = user.filter((item) =>
    `${item.name} ${item.lastname} ${item.email}`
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

                      {/* BUTTON */}
                      <button
                        onClick={() =>
                          setOpenId(openId === item.userID ? null : item.userID)
                        }
                        className="p-2 rounded-md hover:bg-gray-200"
                      >
                        <MoreVertical />
                      </button>

                      {/* DROPDOWN */}
                      {openId === item.userID && (
                        <div className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg z-50">

                          <button
                            onClick={() => {
                              console.log("Edit:", item.userID);
                              setOpenId(null);
                            }}
                            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
                          >
                            <Edit size={16} /> ແກ້ໄຂ
                          </button>

                          <button
                            onClick={() => {
                              removeUser(item.userID)
                            }}
                            className="w-full flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100"
                          >
                            <Trash size={16} /> ລຶບ
                          </button>

                        </div>
                      )}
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