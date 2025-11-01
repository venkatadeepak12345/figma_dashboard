import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { Checkbox } from './components/ui/checkbox';
import { Label } from './components/ui/label';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { toast, Toaster } from 'sonner@2.0.3';
import { Layout } from './components/Layout';
import { DashboardPage } from './components/pages/DashboardPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { AnalyticsPage } from './components/pages/AnalyticsPage';
import { UsersPage } from './components/pages/UsersPage';
import { SettingsPage } from './components/pages/SettingsPage';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});

  // Load saved credentials on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    const savedRememberMe = localStorage.getItem('rememberMe') === 'true';
    
    if (savedEmail && savedRememberMe) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  // Validate email
  const validateEmail = (value: string): string | undefined => {
    if (!value.trim()) {
      return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address';
    }
    return undefined;
  };

  // Validate password
  const validatePassword = (value: string): string | undefined => {
    if (!value) {
      return 'Password is required';
    }
    if (value.length < 8) {
      return 'Password must be at least 8 characters';
    }
    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(value)) {
      return 'Password must contain at least one uppercase letter';
    }
    // Check for at least one lowercase letter
    if (!/[a-z]/.test(value)) {
      return 'Password must contain at least one lowercase letter';
    }
    // Check for at least one number
    if (!/[0-9]/.test(value)) {
      return 'Password must contain at least one number';
    }
    // Check for at least one special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value)) {
      return 'Password must contain at least one special character (!@#$%^&*()_+-=[]{};\':"|,.<>/?)';
    }
    return undefined;
  };

  // Handle email change
  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email) {
      const error = validateEmail(value);
      setErrors(prev => ({ ...prev, email: error }));
    }
  };

  // Handle password change
  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (touched.password) {
      const error = validatePassword(value);
      setErrors(prev => ({ ...prev, password: error }));
    }
  };

  // Handle email blur
  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    const error = validateEmail(email);
    setErrors(prev => ({ ...prev, email: error }));
  };

  // Handle password blur
  const handlePasswordBlur = () => {
    setTouched(prev => ({ ...prev, password: true }));
    const error = validatePassword(password);
    setErrors(prev => ({ ...prev, password: error }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({ email: true, password: true });

    // Validate all fields
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({
      email: emailError,
      password: passwordError,
    });

    // If there are errors, don't submit
    if (emailError || passwordError) {
      toast.error('Please fix the errors in the form');
      return;
    }

    // Handle remember me
    if (rememberMe) {
      localStorage.setItem('rememberedEmail', email);
      localStorage.setItem('rememberMe', 'true');
    } else {
      localStorage.removeItem('rememberedEmail');
      localStorage.removeItem('rememberMe');
    }

    // Simulate login
    toast.success('Login successful! Redirecting to dashboard...');
    console.log('Login attempt with:', { email, password, rememberMe });
    
    // Navigate to home page
    setTimeout(() => {
      setLoggedInEmail(email);
      setIsLoggedIn(true);
    }, 1000);
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInEmail('');
    setPassword('');
    toast.info('You have been logged out');
  };

  // Login Page Component
  const LoginPage = () => (
    <div className="flex h-screen">
      {/* Left side - Login form */}
      <form onSubmit={handleSubmit} className="flex flex-col w-full lg:w-[43%] p-8 lg:p-12 xl:p-16 bg-white">
        {/* Logo */}
        <div className="mb-12">
          <svg width="185" height="65" viewBox="0 0 185 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g>
              {/* Water drop/wave design */}
              <path d="M22 12C22 12 6 18 6 35C6 52 22 58 22 58" stroke="#008B8B" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
              <path d="M16 22C16 22 9 26 9 35C9 44 16 48 16 48" stroke="#1E90FF" strokeWidth="3" fill="none" strokeLinecap="round"/>
              <ellipse cx="27" cy="35" rx="9" ry="17" fill="#20B2AA" opacity="0.5"/>
              <circle cx="32" cy="28" r="3" fill="#87CEEB" opacity="0.7"/>
              <circle cx="35" cy="38" r="2.5" fill="#87CEEB" opacity="0.6"/>
            </g>
          </svg>
          <div className="mt-3">
            <div className="text-[#008B8B] text-xs tracking-wide">هيئة البيئة - أبوظبي</div>
            <div className="text-[#008B8B] text-xs tracking-wide">Environment Agency - Abu Dhabi</div>
          </div>
        </div>

        {/* Welcome text */}
        <h1 className="text-4xl lg:text-5xl text-gray-800 mb-10">
          Welcom<span className="text-[#00CED1]">e</span> Back
        </h1>

        {/* Email field */}
        <div className="mb-6">
          <Label htmlFor="email" className="text-gray-700 mb-2 block text-sm">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={handleEmailBlur}
            className={`w-full focus:border-[#00CED1] focus:ring-[#00CED1] h-12 px-4 ${
              errors.email && touched.email ? 'border-red-500' : 'border-gray-300'
            }`}
            aria-invalid={errors.email && touched.email ? 'true' : 'false'}
          />
          {errors.email && touched.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password field */}
        <div className="mb-5">
          <Label htmlFor="password" className="text-gray-700 mb-2 block text-sm">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              onBlur={handlePasswordBlur}
              className={`w-full focus:border-[#00CED1] focus:ring-[#00CED1] h-12 px-4 pr-12 ${
                errors.password && touched.password ? 'border-red-500' : 'border-gray-300'
              }`}
              aria-invalid={errors.password && touched.password ? 'true' : 'false'}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && touched.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
          {password && !errors.password && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                <div className={`h-1 flex-1 rounded ${password.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`h-1 flex-1 rounded ${/[A-Z]/.test(password) && /[a-z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`h-1 flex-1 rounded ${/[0-9]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`h-1 flex-1 rounded ${/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              <p className="text-xs text-gray-600">Password must contain: 8+ characters, uppercase, lowercase, number, and special character</p>
            </div>
          )}
        </div>

        {/* Remember me and Forgot password */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              className="border-gray-300 data-[state=checked]:bg-[#00CED1] data-[state=checked]:border-[#00CED1]"
            />
            <label htmlFor="remember" className="text-sm text-gray-700 cursor-pointer">
              Remember me
            </label>
          </div>
          <button type="button" className="text-sm text-gray-600 hover:text-[#00CED1] transition-colors">
            Forgot password?
          </button>
        </div>

        {/* Log in button */}
        <Button type="submit" className="w-full bg-[#00CED1] hover:bg-[#00B8B8] text-white mb-6 h-12 transition-colors">
          Log in
        </Button>

        {/* Or divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-3 bg-white text-gray-500">Or</span>
          </div>
        </div>

        {/* UAE Pass button */}
        <Button
          type="button"
          variant="outline"
          className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 mb-8 h-12 transition-colors"
        >
          <svg className="w-6 h-6 mr-2" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#008B8B" strokeWidth="2"/>
            <path d="M12 8V12L15 15" stroke="#008B8B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Sign in with UAE Pass
        </Button>

        {/* Signup link */}
        <div className="text-center text-sm text-gray-700">
          Don't have an account?{' '}
          <button type="button" className="text-gray-900 hover:text-[#00CED1] underline transition-colors">
            Signup
          </button>
        </div>
      </form>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-[57%] relative bg-gray-100">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1654172747385-259a3d1b9d1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMGRlc2VydCUyMGVudmlyb25tZW50fGVufDF8fHx8MTc2MTkwMzU2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Environmental Monitoring - Solar Panels in Desert"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );

  return (
    <>
      <Toaster position="top-right" richColors />
      {!isLoggedIn ? (
        <LoginPage />
      ) : (
        <BrowserRouter>
          <Layout userEmail={loggedInEmail} onLogout={handleLogout}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      )}
    </>
  );
}
