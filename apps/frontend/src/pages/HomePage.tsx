import { useState } from "react"
import { Link } from "react-router-dom"
import { Heart, MessageCircle, Repeat2, Send } from "lucide-react"

interface Post {
  id: string
  author: { name: string; avatar: string; username: string }
  content: string
  likes: number
  comments: number
  createdAt: string
  liked: boolean
}

const DUMMY_POSTS: Post[] = [
  {
    id: "1",
    author: { name: "Chalysta Setyani", avatar: "CS", username: "chalysta" },
    content: "Hari ini belajar ElysiaJS, ternyata mirip banget sama Hono tapi lebih expressive 🔥",
    likes: 24,
    comments: 5,
    createdAt: "2j",
    liked: false,
  },
  {
    id: "2",
    author: { name: "Adhelia Isabel", avatar: "AI", username: "adhelia" },
    content: "Deploy ke AWS EC2 berhasil! Setelah 3 jam debugging environment variable 😭",
    likes: 41,
    comments: 12,
    createdAt: "5j",
    liked: true,
  },
]

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(DUMMY_POSTS)

  const toggleLike = (id: string) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    )
  }

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F5F7]">
      <div className="max-w-[600px] mx-auto">
        <div className="sticky top-0 z-10 bg-[#101010] border-b border-[#3E4042] py-4 px-4 flex justify-center">
          <span className="text-white font-bold text-xl">Threads</span>
        </div>
        <div className="divide-y divide-[#3E4042]">
          {posts.map(post => (
            <div key={post.id} className="px-4 py-4">
              <div className="flex gap-3">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-full bg-[#3E4042] flex items-center justify-center text-sm font-semibold shrink-0">
                    {post.author.avatar}
                  </div>
                  <div className="w-px flex-1 bg-[#333638] min-h-[20px]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-[15px]">{post.author.name}</span>
                    <span className="text-[#777777] text-[13px]">{post.createdAt}</span>
                  </div>
                  {/* Konten post bisa diklik ke detail */}
                  <Link to={`/post/${post.id}`}>
                    <p className="text-[15px] leading-[21px] mb-3 hover:opacity-80">{post.content}</p>
                  </Link>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className="flex items-center gap-1.5 text-[#777777] hover:text-[#FF2E40] transition-colors"
                    >
                      <Heart size={18} className={post.liked ? "fill-[#FF2E40] text-[#FF2E40]" : ""} />
                      <span className="text-[13px]">{post.likes}</span>
                    </button>
                    <Link to={`/post/${post.id}`} className="flex items-center gap-1.5 text-[#777777] hover:text-[#F3F5F7] transition-colors">
                      <MessageCircle size={18} />
                      <span className="text-[13px]">{post.comments}</span>
                    </Link>
                    <button className="text-[#777777] hover:text-[#F3F5F7] transition-colors">
                      <Repeat2 size={18} />
                    </button>
                    <button className="text-[#777777] hover:text-[#F3F5F7] transition-colors">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}