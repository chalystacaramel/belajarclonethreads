import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { ImagePlus, X } from "lucide-react"

export default function NewPostPage() {
  const navigate = useNavigate()
  const [content, setContent] = useState("")
  const [image, setImage] = useState<string | null>(null)
  const MAX_CHARS = 500

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type.startsWith("video/")) {
      alert("Upload video tidak diizinkan!")
      return
    }
    const reader = new FileReader()
    reader.onload = () => setImage(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handlePost = () => {
    if (!content.trim()) return
    // TODO: kirim ke backend
    navigate("/")
  }

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F5F7]">
      <div className="max-w-[600px] mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#101010] border-b border-[#3E4042] px-4 py-3 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="text-[#F3F5F7] text-[15px]">
            Batal
          </button>
          <span className="font-bold text-[16px]">Thread baru</span>
          <Button
            onClick={handlePost}
            disabled={!content.trim()}
            className="bg-white text-[#101010] font-semibold rounded-2xl px-4 h-[32px] text-[14px] disabled:opacity-40"
          >
            Posting
          </Button>
        </div>

        {/* Form */}
        <div className="px-4 py-4 flex gap-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-[#3E4042] flex items-center justify-center text-sm font-semibold shrink-0">
            CS
          </div>

          <div className="flex-1">
            <p className="font-semibold text-[15px] mb-2">chalysta</p>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              maxLength={MAX_CHARS}
              rows={4}
              placeholder="Apa yang sedang terjadi?"
              className="w-full bg-transparent text-[#F3F5F7] text-[15px] leading-[21px] resize-none outline-none placeholder:text-[#777777]"
            />

            {/* Image Preview */}
            {image && (
              <div className="relative mt-2 rounded-xl overflow-hidden">
                <img src={image} alt="preview" className="w-full max-h-[300px] object-cover rounded-xl" />
                <button
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-black/60 rounded-full p-1"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            {/* Toolbar */}
            <div className="flex items-center justify-between mt-3">
              <label className="cursor-pointer text-[#777777] hover:text-[#F3F5F7] transition-colors">
                <ImagePlus size={20} />
                <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </label>
              <span className={`text-[13px] ${content.length > MAX_CHARS * 0.9 ? "text-[#FF2E40]" : "text-[#777777]"}`}>
                {content.length}/{MAX_CHARS}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}