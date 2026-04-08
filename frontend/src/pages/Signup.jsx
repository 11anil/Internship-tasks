import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, UserPlus, Loader2, AlertCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { signup, clearError } from '../store/authSlice';

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  // Clear any existing errors when component mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(signup(formData));
    if (signup.fulfilled.match(resultAction)) {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden transition-colors duration-300">
      {/* Abstract Background */}
      <div className="absolute -top-40 -left-60 w-96 h-96 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-60 -right-20 w-72 h-72 bg-indigo-300 dark:bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-overlay filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      
      <div className="max-w-md w-full space-y-8 z-10">
        <div className="bg-bg-card/80 backdrop-blur-xl p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border-primary transition-colors">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary">
              Create an account
            </h2>
            <p className="mt-2 text-sm text-text-secondary hover:text-text-primary transition-colors">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30 rounded-xl text-sm flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div className="space-y-4">
               <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary/50 group-focus-within:text-blue-50 dark:group-focus-within:text-blue-400 transition-colors">
                  <UserIcon size={20} />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-border-primary rounded-xl leading-5 bg-bg-card/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-900/20 focus:border-blue-500 transition-all sm:text-sm"
                  placeholder="Full name"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary/50 group-focus-within:text-blue-50 dark:group-focus-within:text-blue-400 transition-colors">
                  <Mail size={20} />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-border-primary rounded-xl leading-5 bg-bg-card/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-900/20 focus:border-blue-500 transition-all sm:text-sm"
                  placeholder="Email address"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary/50 group-focus-within:text-blue-50 dark:group-focus-within:text-blue-400 transition-colors">
                  <Lock size={20} />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-border-primary rounded-xl leading-5 bg-bg-card/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-900/20 focus:border-blue-500 transition-all sm:text-sm"
                  placeholder="Password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3.5 px-4 rounded-xl shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <span className="flex items-center gap-2">
                  Create Account
                  <UserPlus size={18} />
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
