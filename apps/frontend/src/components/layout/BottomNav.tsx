import { Link, useLocation } from "react-router-dom"
import { Home, Search, PenSquare, Heart, User } from "lucide-react"

export default function BottomNav() {
  const { pathname } = useLocation()

  const links = [
    { to: "/", icon: Home },
    { to: "/search", icon: Search },
    { to: "/new-post", icon: PenSquare },
    { to: "/notifications", icon: Heart },
    { to: "/profile", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#101010] border-t border-[#3E4042] flex justify-around items-center h-[56px] z-50 max-w-[600px] mx-auto">
      {links.map(({ to, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          className={`flex items-center justify-center w-full h-full transition-colors ${
            pathname === to ? "text-[#F3F5F7]" : "text-[#777777] hover:text-[#F3F5F7]"
          }`}
        >
          <Icon size={24} strokeWidth={pathname === to ? 2.5 : 1.5} />
        </Link>
      ))}
    </nav>
  )
}