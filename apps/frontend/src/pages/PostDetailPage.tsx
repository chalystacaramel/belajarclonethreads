import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Heart, MessageCircle, Repeat2, Send, ArrowLeft } from "lucide-react"

interface Comment {
  id: string
  author: { name: string; avatar: string; username: string }
  content: string
  likes: number
  liked: boolean
  createdAt: string
  replies: Comment[]
}

const DUMMY_POST = {
  id: "1",
  author: { name: "Chalysta Setyani", avatar: "CS", username: "chalysta" },
  content: "Hari ini belajar ElysiaJS, ternyata mirip banget sama Hono tapi lebih expressive 🔥",
  likes: 24,
  comments: 2,
  createdAt: "2j",
  liked: false,
}

const DUMMY_COMMENTS: Comment[] = [
  {
    id: "c1",
    author: { name: "Adhelia Isabel", avatar: "AI", username: "adhelia" },
    content: "Setuju! ElysiaJS type-safety-nya mantap banget",
    likes: 5,
    liked: false,
    createdAt: "1j",
    replies: [
      {
        id: "c1r1",
        author: { name: "Iqlima Nur'Ain", avatar: "IN", username: "iqlima" },
        content: "Apalagi built-in validasi-nya, gak perlu zod manual",
        likes: 2,
        liked: false,
        createdAt: "45m",
        replies: [],
      },
    ],
  },
  {
    id: "c2",
    author: { name: "Andy Emerik", avatar: "AE", username: "andy" },
    content: "Coba bandingkan sama Fastify dong performance-nya",
    likes: 3,
    liked: false,
    createdAt: "30m",
    replies: [],
  },
]

function CommentItem({ comment, depth = 0 }: { comment: Comment; depth?: number }) {
  const [liked, setLiked] = useState(comment.liked)
  const [likes, setLikes] = useState(comment.likes)
  const [showReply, setShowReply] = useState(false)
  const [replyText, setReplyText] = useState("")

  return (
    <div className={depth > 0 ? "ml-10 border-l border-[#3E4042] pl-4 mt-3" : ""}>
      <div className="flex gap-3 py-3">
        <div className="w-9 h-9 rounded-full bg-[#3E4042] flex items-center justify-center text-xs font-semibold shrink-0">
          {comment.author.avatar}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-[14px]">{comment.author.name}</span>
            <span className="text-[#777777] text-[12px]">{comment.createdAt}</span>
          </div>
          <p className="text-[14px] leading-[20px] mb-2">{comment.content}</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => { setLiked(!liked); setLikes(liked ? likes - 1 : likes + 1) }}
              className="flex items-center gap-1 text-[#777777] hover:text-[#FF2E40] transition-colors"
            >
              <Heart size={15} className={liked ? "fill-[#FF2E40] text-[#FF2E40]" : ""} />
              <span className="text-[12px]">{likes}</span>
            </button>
            {depth < 1 && (
              <button
                onClick={() => setShowReply(!showReply)}
                className="text-[#777777] hover:text-[#F3F5F7] text-[12px] transition-colors"
              >
                Balas
              </button>
            )}
          </div>
          {showReply && (
            <div className="mt-2 flex gap-2">
              <input
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="Tulis balasan..."
                className="flex-1 bg-[#1E1E1E] text-[#F3F5F7] rounded-xl px-3 py-2 text-[13px] outline-none placeholder:text-[#777777]"
              />
              <button
                onClick={() => { setReplyText(""); setShowReply(false) }}
                className="text-[#1877F2] text-[13px] font-semibold px-2"
              >
                Kirim
              </button>
            </div>
          )}
        </div>
      </div>
      {comment.replies.map(reply => (
        <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
      ))}
    </div>
  )
}

export default function PostDetailPage() {
  const navigate = useNavigate()
  const [post, setPost] = useState(DUMMY_POST)
  const [newComment, setNewComment] = useState("")

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F5F7]">
      <div className="max-w-[600px] mx-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#101010] border-b border-[#3E4042] px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-[#F3F5F7]">
            <ArrowLeft size={22} />
          </button>
          <span className="font-bold text-[16px]">Thread</span>
        </div>

        {/* Post */}
        <div className="px-4 py-4 border-b border-[#3E4042]">
          <div className="flex gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#3E4042] flex items-center justify-center text-sm font-semibold shrink-0">
              {post.author.avatar}
            </div>
            <div>
              <p className="font-semibold text-[15px]">{post.author.name}</p>
              <p className="text-[#777777] text-[13px]">@{post.author.username}</p>
            </div>
          </div>
          <p className="text-[15px] leading-[21px] mb-3">{post.content}</p>
          <p className="text-[#777777] text-[13px] mb-3">{post.createdAt} yang lalu</p>
          <div className="flex items-center gap-5 py-3 border-t border-[#3E4042]">
            <button
              onClick={() => setPost(p => ({ ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }))}
              className="flex items-center gap-1.5 text-[#777777] hover:text-[#FF2E40] transition-colors"
            >
              <Heart size={20} className={post.liked ? "fill-[#FF2E40] text-[#FF2E40]" : ""} />
              <span className="text-[14px]">{post.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-[#777777]">
              <MessageCircle size={20} />
              <span className="text-[14px]">{post.comments}</span>
            </button>
            <button className="text-[#777777]"><Repeat2 size={20} /></button>
            <button className="text-[#777777]"><Send size={20} /></button>
          </div>
        </div>

        {/* Comments */}
        <div className="px-4 divide-y divide-[#3E4042]">
          {DUMMY_COMMENTS.map(comment => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>

        {/* Input Komentar */}
        <div className="fixed bottom-[56px] left-0 right-0 max-w-[600px] mx-auto bg-[#101010] border-t border-[#3E4042] px-4 py-3 flex gap-3">
          <div className="w-8 h-8 rounded-full bg-[#3E4042] flex items-center justify-center text-xs font-semibold shrink-0">
            CS
          </div>
          <input
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            placeholder="Tambahkan komentar..."
            className="flex-1 bg-transparent text-[#F3F5F7] text-[14px] outline-none placeholder:text-[#777777]"
          />
          {newComment && (
            <button
              onClick={() => setNewComment("")}
              className="text-[#1877F2] text-[14px] font-semibold"
            >
              Kirim
            </button>
          )}
        </div>
      </div>
    </div>
  )
}