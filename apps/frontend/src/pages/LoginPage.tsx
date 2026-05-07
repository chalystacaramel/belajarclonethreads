import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: connect ke backend
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-[#101010] flex items-center justify-center">
      <div className="w-full max-w-[370px] px-4 flex flex-col items-center gap-6">

        {/* Logo */}
        <div className="text-white font-bold mb-2" style={{ fontSize: "54px", lineHeight: "1" }}>
          𝕿
        </div>
        <h1 className="text-[#F3F5F7] font-bold text-[24px] -mt-4">Masuk ke Threads</h1>

        {/* Form */}
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-[#1E1E1E] text-[#F3F5F7] placeholder:text-[#8A8D91] border border-[#3E4042] focus:border-[#65676B] rounded-xl px-4 py-3 text-[15px] outline-none transition-colors"
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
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
            disabled={!email || !password}
            className="w-full bg-white text-[#101010] font-semibold text-[15px] rounded-[18px] h-[56px] hover:bg-gray-100 disabled:opacity-40"
          >
            Masuk
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 w-full">
          <div className="flex-1 h-px bg-[#3E4042]" />
          <span className="text-[#8A8D91] text-[14px]">atau</span>
          <div className="flex-1 h-px bg-[#3E4042]" />
        </div>

        {/* Google OAuth */}
        <Button
          variant="outline"
          className="w-full border-[#3E4042] text-[#F3F5F7] bg-transparent rounded-[18px] h-[56px] text-[15px] hover:bg-[#1E1E1E] flex items-center gap-3"
        >
          <svg width="18" height="18" viewBox="0 0 18 18">
            <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"/>
            <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"/>
            <path fill="#FBBC05" d="M3.964 10.707A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.039l3.007-2.332z"/>
            <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"/>
          </svg>
          Masuk dengan Google
        </Button>

        {/* Register link */}
        <p className="text-[#8A8D91] text-[14px]">
          Belum punya akun?{" "}
          <Link to="/register" className="text-[#F3F5F7] font-semibold hover:underline">
            Daftar
          </Link>
        </p>

      </div>
    </div>
  )
}