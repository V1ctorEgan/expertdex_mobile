import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../store/authSlice';
import Button from '../../../shared/components/ui/Button';
import Input from '../../../shared/components/ui/Input';

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated, userType } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Clear any existing errors when component mounts
    dispatch(clearError());
  }, [dispatch]);

  const checkOnboardingDone = () => {
    try {
      const u = JSON.parse(localStorage.getItem('user') || '{}');
      if (u && u.id) {
        return localStorage.getItem(`onboardingComplete_${u.id}`) === 'true';
      }
    } catch {}
    return localStorage.getItem('onboardingComplete') === 'true';
  };

  useEffect(() => {
    // Redirect if already authenticated
    if (isAuthenticated) {
      const onboarded = checkOnboardingDone();
      if (!onboarded) {
        // send to onboarding based on type
        if (userType === 'driver') {
          navigate('/onboarding/driversignup');
          return;
        }
        if (userType === 'company') {
          navigate('/company/onboarding');
          return;
        }
        // default to general onboarding
        navigate('/onboarding');
        return;
      }

      // if onboarding already complete, go to appropriate dashboard
      if (userType === 'user' || userType === 'customer') {
        navigate('/booking');
      } else if (userType === 'driver') {
        navigate('/driver/dashboard');
      } else if (userType === 'company') {
        navigate('/company/dashboard');
      } else {
        navigate('/provider/dashboard');
      }
    }
  }, [isAuthenticated, userType, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) {
      dispatch(clearError());
    }
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      return;
    }

    try {
      await dispatch(login(formData)).unwrap();
      // Navigation will be handled by useEffect above
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const handleQuickLogin = (email, password) => {
    setFormData({ email, password });
    dispatch(login({ email, password }));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-8  justify-center items-center flex flex-col">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 w-full text-center">
            Welcome Back
          </h1>
          <p className="text-gray-500 w-full text-center">Sign in to continue to Expertdex</p>
        </div>

        {/* Logo or Brand (Optional) */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-4xl">🚚</span>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 px-6">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-start">
              <span className="text-red-500 mr-2">⚠️</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-red-800">Login Failed</p>
                <p className="text-xs text-red-600 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john.doe@example.com"
          />

          <div className="relative">
            <Input
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-10.5 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <div className="text-sm text-blue-600  font-semibold hover:underline">
              Forgot Password?
            </div>
          </div>
        </div>

        <div className="mt-8">
          <Button 
            onClick={handleSubmit} 
            className='text-center'
            disabled={isLoading || !formData.email || !formData.password}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <span 
            onClick={() => navigate('/onboarding')}
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
          >
            Sign Up
          </span>
        </p>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Social Login Buttons (Optional) */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="flex items-center justify-center py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <span className="mr-2">🔵</span>
            <span className="text-sm font-medium text-gray-700">Google</span>
          </div>
          <div className="flex items-center justify-center py-3 px-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <span className="mr-2">📘</span>
            <span className="text-sm font-medium text-gray-700">Facebook</span>
          </div>
        </div>

        {/* Test Credentials Section */}
        <div className="mt-8 p-5 bg-linear-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
          <div className="flex items-start mb-3">
            <span className="text-xl mr-2">🔐</span>
            <div>
              <p className="text-xs font-bold text-gray-700 mb-1">
                Test Accounts (Demo Only)
              </p>
              <p className="text-xs text-gray-600 mb-3">
                Click to quick login with demo credentials
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {/* Customer Account */}
            <div
              onClick={() => handleQuickLogin('customer@expertdex.com', 'password123')}
              className="w-full text-left p-3 bg-white rounded-xl hover:shadow-md transition-all border border-blue-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-700 flex items-center">
                    <span className="mr-2">👤</span>
                    Customer Account
                  </p>
                  <p className="text-xs text-gray-500 mt-1 font-mono">
                    customer@expertdex.com
                  </p>
                </div>
                <span className="text-blue-600 text-sm">→</span>
              </div>
            </div>

            {/* Provider Account */}
            <div
              onClick={() => handleQuickLogin('provider@expertdex.com', 'password123')}
              className="w-full text-left p-3 bg-white rounded-xl hover:shadow-md transition-all border border-blue-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-700 flex items-center">
                    <span className="mr-2">🚚</span>
                    Provider Account
                  </p>
                  <p className="text-xs text-gray-500 mt-1 font-mono">
                    provider@expertdex.com
                  </p>
                </div>
                <span className="text-blue-600 text-sm">→</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-blue-100">
            <p className="text-xs text-gray-600 flex items-center">
              <span className="mr-1">🔑</span>
              Password for all accounts: <span className="font-mono font-semibold ml-1">password123</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-8 text-center">
        <p className="text-xs text-gray-500">
          By signing in, you agree to our{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Terms of Service
          </span>{' '}
          and{' '}
          <span className="text-blue-600 hover:underline cursor-pointer">
            Privacy Policy
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;