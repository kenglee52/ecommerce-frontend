import { createUser } from '../../services/user.service';
import { useState, useContext } from 'react';
import { User, Mail, Lock, Phone, ShieldCheck, Users } from 'lucide-react';
import { UserContext } from '../../context/UserProvider';
import Swal from 'sweetalert2';
function UserForm() {
  const inputClass =
    "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 pl-11 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all";

  const labelClass = "block text-sm font-semibold text-slate-600 mb-1 ml-1";
  const iconClass = "absolute left-3 top-[38px] text-slate-400 w-5 h-5";

  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const { setRefresh } = useContext(UserContext);


  const SubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const createSuccess = await createUser(
        name, lastname, gender, tel, email, password, role
      );

      if (createSuccess) {
        Swal.fire({
          title: "ສຳເລັດ",
          text: "ເພີ່ມສຳເລັດແລ້ວ",
          icon: "success",
          showConfirmButton: false,
          timer: 2500
        });

        setRefresh((prev: boolean) => !prev);

        // reset
        setName("");
        setLastname("");
        setGender("");
        setTel("");
        setEmail("");
        setPassword("");
        setRole("");
      }
    } catch (error) {
      console.error(error);
      alert("error");
    }
  };

  return (
    <div className="p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-100">

          {/* Header */}
          <div className="p-8 border-b border-slate-100 flex items-center gap-4">
            <div className="bg-gradient-to-br from-red-600 to-red-800 p-3 rounded-2xl text-white shadow-lg">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800">
                ສ້າງຜູ້ໃຊ້ໃໝ່
              </h2>
              <p className="text-sm text-slate-400">
                ປ້ອນຂໍ້ມູນເພື່ອເພີ່ມ User ເຂົ້າລະບົບ
              </p>
            </div>
          </div>

          {/* Form */}
          <form className="p-8" onSubmit={SubmitForm}>

            {/* ===== Personal Section ===== */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-red-600 rounded"></div>
              <h3 className="font-bold text-slate-700">ຂໍ້ມູນສ່ວນຕົວ</h3>
            </div>

            {/* Responsive Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">

              {/* First Name */}
              <div className="relative lg:col-span-3">
                <label className={labelClass}>ຊື່</label>
                <User className={iconClass} />
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="ສົມສັກ" className={inputClass} />
              </div>

              {/* Last Name */}
              <div className="relative lg:col-span-3">
                <label className={labelClass}>ນາມສະກຸນ</label>
                <User className={iconClass} />
                <input value={lastname} onChange={(e) => setLastname(e.target.value)} type="text" placeholder="ແກ້ວມະນີ" className={inputClass} />
              </div>

              {/* Gender */}
              <div className="relative lg:col-span-2">
                <label className={labelClass}>ເພດ</label>
                <Users className={iconClass} />
                <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputClass} defaultValue="">
                  <option value="" disabled>ເພດ</option>
                  <option>ຊາຍ</option>
                  <option>ຍິງ</option>
                  <option>ອື່ນໆ</option>
                </select>
              </div>

              {/* Phone */}
              <div className="relative lg:col-span-4">
                <label className={labelClass}>ເບີໂທ</label>
                <Phone className={iconClass} />
                <input value={tel} onChange={(e) => setTel(e.target.value)} type="tel" placeholder="020 xxxx xxxx" className={inputClass} />
              </div>

            </div>

            {/* ===== Account Section ===== */}
            <div className="flex items-center gap-2 mt-10 mb-4">
              <div className="w-1 h-5 bg-red-600 rounded"></div>
              <h3 className="font-bold text-slate-700">ບັນຊີ & ຄວາມປອດໄພ</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Email */}
              <div className="relative">
                <label className={labelClass}>ອີເມວ</label>
                <Mail className={iconClass} />
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="user@email.com" className={inputClass} />
              </div>

              {/* Password */}
              <div className="relative">
                <label className={labelClass}>ລະຫັດຜ່ານ</label>
                <Lock className={iconClass} />
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="text" className={inputClass} placeholder='***********' />
              </div>

              {/* Role */}
              <div className="relative">
                <label className={labelClass}>ສິດທິໃຊ້ລະບົບ</label>
                <ShieldCheck className={iconClass} />
                <select value={role} onChange={(e) => setRole(e.target.value)} className={inputClass}>
                  <option value="" disabled>ສິດທິ</option>
                  <option value="ແອັດມິນ">ແອັດມິນ</option>
                  <option value="ພະນັກງານຈັດສົ່ງ">ພະນັກງານຈັດສົ່ງ</option>
                </select>
              </div>

            </div>

            {/* ===== Buttons ===== */}
            <div className="flex justify-end gap-4 mt-10 pt-6 border-t border-slate-100">
              <button
                type="submit"
                className="px-8 py-3 rounded-xl cursor-pointer bg-gradient-to-r from-red-600 to-red-800 text-white font-semibold shadow-lg hover:shadow-red-300 transition-all active:scale-95"
              >
                ບັນທຶກຂໍ້ມູນ
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default UserForm;