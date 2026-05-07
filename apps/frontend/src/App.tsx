import { Routes, Route } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'
import NewPostPage from './pages/NewPostPage'
import PostDetailPage from './pages/PostDetailPage'
import BottomNav from './components/layout/BottomNav'

function App() {
  return (
    <>
      <div className="pb-[56px]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/post/:id" element={<PostDetailPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/search" element={<div className="min-h-screen bg-[#101010] text-white p-4">Cari</div>} />
          <Route path="/new-post" element={<NewPostPage />} />
        </Routes>
      </div>
      <BottomNav />
    </>
  )
}

export default App