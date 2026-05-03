import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { logout } from '../app/features/authSlice'
import { LayoutDashboard, Sparkles, LogOut } from 'lucide-react'
import logo from "../assets/logo.svg";

const Navbar = ({ onOpenAnalyzer }) => {

  const { user } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const logoutUser = () => {
    dispatch(logout())
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <div className='sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200'>
      
      <nav className='flex items-center justify-between max-w-7xl mx-auto px-6 py-3'>

        {/* LOGO */}
        <Link to='/app/dashboard' className='flex items-center gap-2'>
          <img src={logo} alt="logo" className="h-10"/>
          
        </Link>

        {/* NAV */}
        <div className='flex items-center gap-6 text-sm font-medium'>

          <Link 
            to="/dashboard"
            className={`flex items-center gap-1 transition ${
              isActive('/dashboard')
                ? 'text-blue-600'
                : 'text-slate-600 hover:text-blue-500'
            }`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          {/* 🔥 Analyzer Button */}
          <button
            onClick={onOpenAnalyzer}
            className='flex items-center gap-1 text-purple-600 hover:text-purple-500 transition'
          >
            <Sparkles size={18} />
            Analyze
          </button>

        </div>

        {/* USER */}
        <div className='flex items-center gap-4'>

          <p className='hidden sm:block text-sm'>
            Hi, <span className='font-semibold'>{user?.name}</span>
          </p>

          <button 
            onClick={logoutUser}
            className='flex items-center gap-2 bg-slate-900 text-white px-4 py-1.5 rounded-full hover:bg-slate-800 transition active:scale-95'
          >
            <LogOut size={16} />
            Logout
          </button>

        </div>

      </nav>
    </div>
  )
}

export default Navbar
