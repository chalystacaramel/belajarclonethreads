import { Heart, MessageCircle, UserPlus } from "lucide-react"

const DUMMY_NOTIFS = [
  { id: "1", type: "like", user: "Adhelia Isabel", avatar: "AI", content: "menyukai postinganmu", time: "2j" },
  { id: "2", type: "comment", user: "Iqlima Nur'Ain", avatar: "IN", content: "mengomentari: Keren banget!", time: "4j" },
  { id: "3", type: "follow", user: "Andy Emerik", avatar: "AE", content: "mulai mengikutimu", time: "1h" },
  { id: "4", type: "like", user: "Aisyah", avatar: "AS", content: "menyukai postinganmu", time: "2h" },
]

const iconMap = {
  like: <Heart size={14} className="text-[#FF2E40] fill-[#FF2E40]" />,
  comment: <MessageCircle size={14} className="text-[#1877F2]" />,
  follow: <UserPlus size={14} className="text-[#31A24C]" />,
}

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F5F7]">
      <div className="max-w-[600px] mx-auto">
        <div className="sticky top-0 bg-[#101010] border-b border-[#3E4042] py-4 px-4">
          <h1 className="text-[18px] font-bold">Aktivitas</h1>
        </div>
        <div className="divide-y divide-[#3E4042]">
          {DUMMY_NOTIFS.map(notif => (
            <div key={notif.id} className="flex items-center gap-3 px-4 py-4">
              <div className="relative shrink-0">
                <div className="w-10 h-10 rounded-full bg-[#3E4042] flex items-center justify-center text-sm font-semibold">
                  {notif.avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#1E1E1E] flex items-center justify-center">
                  {iconMap[notif.type as keyof typeof iconMap]}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <span className="font-semibold text-[15px]">{notif.user} </span>
                <span className="text-[#777777] text-[15px]">{notif.content}</span>
              </div>
              <span className="text-[#777777] text-[13px] shrink-0">{notif.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}