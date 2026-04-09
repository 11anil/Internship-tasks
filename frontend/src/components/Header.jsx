import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../store/authSlice';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { theme, toggleTheme } = useTheme();
  
  const { user } = useSelector((state) => state.auth);
  const isAuthenticated = !!user;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  // Utility to handle active state styles
  const linkStyles = ({ isActive }) => 
    `text-sm font-semibold transition-all duration-200 ${
      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-text-secondary hover:text-text-primary'
    }`;

  const mobileLinkStyles = ({ isActive }) =>
    `block px-4 py-3 text-base font-semibold rounded-lg transition-all duration-200 ${
      isActive ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-l-4 border-blue-600' : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary border-l-4 border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-primary bg-bg-card/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2 group relative z-10">
          <span className="text-xl font-bold tracking-tight text-text-primary group-hover:opacity-80 transition-opacity">
            Minimal<span className="text-blue-600">Blog</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={linkStyles}>
            Home
          </NavLink>
          <NavLink to="/posts" className={linkStyles}>
            Posts
          </NavLink>
          <NavLink to="/albums" className={linkStyles} target="_blank" rel="noopener noreferrer">
            Albums
          </NavLink>
          <NavLink to="/todos" className={linkStyles}>
            All Todos
          </NavLink>
          <NavLink to="/about" className={linkStyles}>
            About
          </NavLink>
          
          {/* Action Button & Theme Toggle */}
          <div className="ml-2 border-l border-border-primary pl-6 flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-bg-secondary text-text-secondary hover:text-blue-600 dark:hover:text-blue-400 transition-all active:scale-95 border border-border-primary"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {isAuthenticated ? (
              <>
                <Link to="/profile" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  My Profile
                </Link>
                <button 
                   onClick={handleLogout}
                   className="rounded-full bg-bg-secondary border border-border-primary px-4 py-2 text-sm font-semibold text-text-primary transition-all hover:bg-bg-card active:scale-95"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-semibold text-text-secondary hover:text-blue-600 transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-blue-700 active:scale-95 shadow-sm">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Mobile Menu & Theme Toggle */}
        <div className="md:hidden flex items-center gap-2 relative z-10">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-bg-secondary text-text-secondary hover:text-blue-600 transition-all border border-border-primary"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button 
            className="flex items-center justify-center p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border-primary bg-bg-card shadow-xl absolute w-full left-0 top-16 origin-top animate-in slide-in-from-top-2 fade-in duration-200">
          <nav className="flex flex-col space-y-1 px-4 py-6 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <NavLink to="/" onClick={() => setIsMenuOpen(false)} className={mobileLinkStyles}>
              Home
            </NavLink>
            <NavLink to="/posts" onClick={() => setIsMenuOpen(false)} className={mobileLinkStyles}>
              Posts
            </NavLink>
            <NavLink to="/albums" onClick={() => setIsMenuOpen(false)} className={mobileLinkStyles} target="_blank" rel="noopener noreferrer">
              Albums
            </NavLink>
            <NavLink to="/todos" onClick={() => setIsMenuOpen(false)} className={mobileLinkStyles}>
              All Todos
            </NavLink>
            <NavLink to="/about" onClick={() => setIsMenuOpen(false)} className={mobileLinkStyles}>
              About
            </NavLink>
            
            <div className="pt-6 mt-4 border-t border-border-primary flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="w-full text-center rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 px-4 py-3.5 text-sm font-semibold text-blue-600 dark:text-blue-400 transition-all hover:bg-blue-100 active:scale-95 shadow-sm">
                    My Profile
                  </Link>
                  <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full rounded-xl bg-bg-secondary border border-border-primary px-4 py-3.5 text-sm font-semibold text-text-primary transition-all hover:bg-bg-card active:scale-95 shadow-sm">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full text-center rounded-xl bg-bg-card border border-border-primary px-4 py-3.5 text-sm font-semibold text-text-primary transition-all hover:bg-bg-secondary active:scale-95 shadow-sm">
                    Login
                  </Link>
                  <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="w-full text-center rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white transition-all hover:bg-blue-700 active:scale-95 shadow-sm">
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;