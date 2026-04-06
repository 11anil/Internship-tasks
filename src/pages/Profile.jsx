import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Mail, Lock, Loader2, Save, AlertCircle, CheckCircle2, User as UserIcon, Shield, MapPin, Calendar } from 'lucide-react';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', joinedDate: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Get current user session from LocalStorage
  const storedUser = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!storedUser) {
      navigate('/login');
      return;
    }
    
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const dateObj = new Date(response.data.user.createdAt);
        const formattedDate = !isNaN(dateObj) ? dateObj.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently';

        setFormData({
          name: response.data.user.name || '',
          email: response.data.user.email || '',
          password: '',
          joinedDate: formattedDate
        });
      } catch (err) {
        setError('Failed to load profile details.');
      } finally {
        setIsFetching(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const payload = { 
        name: formData.name, 
        email: formData.email 
      };
      
      if (formData.password.trim() !== '') {
        payload.password = formData.password;
      }

      const response = await axios.put('http://localhost:5000/api/users/profile', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      localStorage.setItem('user', JSON.stringify(response.data.user));
      setSuccessMessage('Profile updated successfully!');
      setFormData(prev => ({ ...prev, password: '' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  // Generate placeholder initials for avatar
  const initials = formData.name ? formData.name.substring(0, 2).toUpperCase() : 'US';

  return (
    <div className="min-h-screen bg-transparent py-12 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary tracking-tight">Account Settings</h1>
          <p className="text-text-secondary mt-2">Manage your profile information and security preferences.</p>
        </div>

        <div className="bg-bg-card rounded-2xl shadow-sm border border-border-primary overflow-hidden text-sm transition-colors">
          <div className="h-40 w-full bg-linear-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <div className="px-6 sm:px-8 pb-10">
            {/* Avatar Section */}
            <div className="relative flex flex-col sm:flex-row sm:justify-between items-center sm:items-end -mt-16 sm:-mt-16 mb-8 sm:mb-10 gap-4 sm:gap-0">
              <div className="relative group self-center sm:self-auto">
                <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full border-4 border-bg-card bg-bg-secondary flex items-center justify-center text-3xl font-bold text-blue-600 dark:text-blue-400 shadow-md transition-colors">
                  {initials}
                </div>
              </div>
              
              <div className="flex gap-6 text-sm text-text-secondary mb-0 sm:mb-2">
                <div className="flex items-center gap-2 bg-bg-secondary px-3 py-1.5 rounded-full transition-colors">
                  <Calendar size={16} className="text-text-secondary/50" />
                  <span className="font-medium">Joined {formData.joinedDate || 'Recently'}</span>
                </div>
              </div>
            </div>

            <hr className="border-border-primary mb-10" />

            <form onSubmit={handleSubmit} className="space-y-12">
              
              {/* Status Messages */}
              {(error || successMessage) && (
                <div className={`p-4 rounded-xl border flex items-start gap-3 ${error ? 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900/30 text-red-700 dark:text-red-400' : 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-900/30 text-emerald-700 dark:text-emerald-400'}`}>
                  {error ? <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" /> : <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />}
                  <div className="text-sm font-medium">{error || successMessage}</div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                
                {/* Left Column: Descriptions */}
                <div className="md:col-span-1 space-y-1">
                  <div className="flex items-center gap-2 text-text-primary font-semibold text-lg mb-1">
                    <UserIcon size={20} className="text-blue-600 dark:text-blue-400" />
                    Personal Info
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Update your photo and personal details here. This will be displayed publicly on your profile.
                  </p>
                </div>
                
                {/* Right Column: Inputs */}
                <div className="md:col-span-2 space-y-6 bg-bg-secondary/50 p-6 rounded-2xl border border-border-primary transition-colors">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-text-primary">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary/50">
                        <UserIcon size={18} />
                      </div>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-4 py-3 border border-border-primary rounded-xl bg-bg-card shadow-sm placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-text-primary"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-text-primary">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary/50">
                        <Mail size={18} />
                      </div>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-4 py-3 border border-border-primary rounded-xl bg-bg-card shadow-sm placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm text-text-primary"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <hr className="border-border-primary" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Security Section */}
                <div className="md:col-span-1 space-y-1">
                  <div className="flex items-center gap-2 text-text-primary font-semibold text-lg mb-1">
                    <Shield size={20} className="text-text-primary" />
                    Security
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Ensure your account is using a long, random password to stay secure.
                  </p>
                </div>

                <div className="md:col-span-2 bg-bg-secondary/50 p-6 rounded-2xl border border-border-primary transition-colors">
                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-semibold text-text-primary">New Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary/50">
                        <Lock size={18} />
                      </div>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-4 py-3 border border-border-primary rounded-xl bg-bg-card shadow-sm placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 focus:border-text-primary transition-all text-sm text-text-primary"
                        placeholder="Leave blank to keep current password"
                      />
                    </div>
                    <p className="text-xs text-text-secondary mt-1">Must be at least 8 characters long.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-border-primary flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="px-6 py-3 border border-border-primary text-text-secondary rounded-xl text-sm font-medium hover:bg-bg-secondary hover:text-text-primary transition-all focus:outline-none focus:ring-2 focus:ring-border-primary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-3 bg-blue-600 dark:bg-blue-600 text-white rounded-xl text-sm font-medium shadow-sm hover:bg-blue-700 dark:hover:bg-blue-500 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-900 focus:ring-blue-600 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
