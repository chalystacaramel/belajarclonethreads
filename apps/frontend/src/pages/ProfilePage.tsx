import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Grid3x3, Bookmark } from "lucide-react"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"posts" | "saved">("posts")
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    name: "Chalysta Setyani",
    username: "chalysta",
    bio: "Mahasiswa Sistem Informasi UNTAN 🎓",
    avatar: "CS",
  })
  const [form, setForm] = useState(profile)

  const handleSave = () => {
    setProfile(form)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F5F7]">
      <div className="max-w-[600px] mx-auto">
        {/* Header */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-[20px] font-bold">{profile.name}</h1>
              <p className="text-[#777777] text-[15px]">@{profile.username}</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-[#3E4042] flex items-center justify-center text-xl font-bold">
              {profile.avatar}
            </div>
          </div>
          <p className="text-[15px] leading-[21px] mb-4">{profile.bio}</p>
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            className="w-full border-[#3E4042] text-[#F3F5F7] bg-transparent rounded-xl h-[36px] text-[15px] hover:bg-[#1E1E1E]"
          >
            Edit profil
          </Button>
        </div>

        {/* Edit Modal */}
        {isEditing && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center">
            <div className="bg-[#1E1E1E] w-full max-w-[600px] rounded-t-2xl p-6">
              <h2 className="text-[18px] font-bold mb-4">Edit profil</h2>
              <div className="flex flex-col gap-3">
                <div>
                  <label className="text-[13px] text-[#777777] mb-1 block">Nama</label>
                  <input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#3E4042] text-[#F3F5F7] rounded-xl px-4 py-3 text-[15px] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-[#777777] mb-1 block">Username</label>
                  <input
                    value={form.username}
                    onChange={e => setForm({ ...form, username: e.target.value })}
                    className="w-full bg-[#3E4042] text-[#F3F5F7] rounded-xl px-4 py-3 text-[15px] outline-none"
                  />
                </div>
                <div>
                  <label className="text-[13px] text-[#777777] mb-1 block">Bio</label>
                  <textarea
                    value={form.bio}
                    onChange={e => setForm({ ...form, bio: e.target.value })}
                    rows={3}
                    className="w-full bg-[#3E4042] text-[#F3F5F7] rounded-xl px-4 py-3 text-[15px] outline-none resize-none"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="outline"
                  className="flex-1 border-[#3E4042] text-[#F3F5F7] bg-transparent rounded-xl"
                >
                  Batal
                </Button>
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-white text-[#101010] font-semibold rounded-xl"
                >
                  Simpan
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex border-b border-[#3E4042]">
          <button
            onClick={() => setActiveTab("posts")}
            className={`flex-1 flex justify-center py-3 border-b-2 transition-colors ${
              activeTab === "posts" ? "border-[#F3F5F7] text-[#F3F5F7]" : "border-transparent text-[#777777]"
            }`}
          >
            <Grid3x3 size={20} />
          </button>
          <button
            onClick={() => setActiveTab("saved")}
            className={`flex-1 flex justify-center py-3 border-b-2 transition-colors ${
              activeTab === "saved" ? "border-[#F3F5F7] text-[#F3F5F7]" : "border-transparent text-[#777777]"
            }`}
          >
            <Bookmark size={20} />
          </button>
        </div>

        {/* Posts Grid */}
        <div className="p-1">
          {activeTab === "posts" ? (
            <div className="grid grid-cols-3 gap-1">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-square bg-[#1E1E1E] rounded-sm flex items-center justify-center text-[#777777] text-sm">
                  Post {i}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-[#777777]">Belum ada yang disimpan</div>
          )}
        </div>
      </div>
    </div>
  )
}