import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff } from "lucide-react"

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: connect ke backend
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-[#101010] flex items-center justify-center">
      <div className="w-full max-w-[370px] px-4 flex flex-col items-center gap-6">

        <div className="text-white font-bold mb-2" style={{ fontSize: "54px", lineHeight: "1" }}>
          𝕿
        </div>
        <h1 className="text-[#F3F5F7] font-bold text-[24px] -mt-4">Buat Akun Baru</h1>

        <form onSubmit={handleRegister} className="w-full flex flex-col gap-3">
          <input
            type="text"
            placeholder="Nama lengkap"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full bg-[#1E1E1E] text-[#F3F5F7] placeholder:text-[#8A8D91] border border-[#3E4042] focus:border-[#65676B] rounded-xl px-4 py-3 text-[15px] outline-none transition-colors"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="w-full bg-[#1E1E1E] text-[#F3F5F7] placeholder:text-[#8A8D91] border border-[#3E4042] focus:border-[#65676B] rounded-xl px-4 py-3 text-[15px] outline-none transition-colors"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="w-full bg-[#1E1E1E] text-[#F3F5F7] placeholder:text-[#8A8D91] border border-[#3E4042] focus:border-[#65676B] rounded-xl px-4 py-3 text-[15px] outline-none transition-colors pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8D91]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <Button
            type="submit"
            disabled={!form.name || !form.email || !form.password}
            className="w-full bg-white text-[#101010] font-semibold text-[15px] rounded-[18px] h-[56px] hover:bg-gray-100 disabled:opacity-40"
          >
            Daftar
          </Button>
        </form>

        <p className="text-[#8A8D91] text-[14px]">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-[#F3F5F7] font-semibold hover:underline">
            Masuk
          </Link>
        </p>

      </div>
    </div>
  )
}