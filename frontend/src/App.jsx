import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Routes, Route } from 'react-router-dom'
import { getMe } from './store/authSlice'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import Posts from './pages/Posts'
import Albums from './pages/Albums'
import Todos from './pages/Todos'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Profile from './pages/Profile'
import Footer from './components/Footer'

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  return (
    <>
      <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col transition-colors duration-300">
        <Header/>
        <main className="flex-1">
          <Routes>
            <Route path="/" element={
              <>
                <HeroSection/>
                <Posts/>
              </>
            } />
            <Route path="/posts" element={<Posts/>} />
            <Route path="/albums" element={<Albums/>} />
            <Route path="/todos" element={<Todos/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/profile" element={<Profile/>} />
          </Routes>
        </main>
        <Footer/>
      </div>
    </>
  )
}

export default App
