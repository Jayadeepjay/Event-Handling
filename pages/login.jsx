import React, { useState } from 'react';
import { GoogleLoginButton, FacebookLoginButton } from 'react-social-login-buttons';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { z } from 'zod';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('login');
  const [userType, setUserType] = useState('customer');
  const [loginError, setLoginError] = useState('');

  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(4),
    // ... other fields based on user type
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  });

  const router = useRouter();

  // Test accounts
  const testAccounts = {
    customer: { email: 'cust@jayevents.com', password: 'test' },
    vendor: { email: 'vendor@jayevents.com', password: 'test' },
    admin: { email: 'admin@jayevents.com', password: 'test' },
  };

  const onSubmit = (data) => {
    setLoginError('');
    if (activeTab === 'login') {
      const testAccount = testAccounts[userType];
      if (
        data.email === testAccount.email &&
        data.password === testAccount.password
      ) {
        // Redirect based on user type
        if (userType === 'customer') {
          router.push('/cust-dashboard');
        } else if (userType === 'vendor') {
          router.push('/vendor-dashboard');
        } else if (userType === 'admin') {
          router.push('/admin-dashboard');
        }
      } else {
        setLoginError('Invalid credentials for ' + userType + ' account.');
      }
    } else {
      // Implement signup logic here if needed
      setLoginError('Signup is not implemented in this demo.');
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Social login with ${provider}`);
    // Implement actual social login logic here
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden">
        <div className="p-8">
          {/* User type selector */}
          <div className="flex mb-6 rounded-lg bg-gray-100 p-1">
            {['customer', 'vendor', 'admin'].map((type) => (
              <button
                key={type}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  userType === type ? 'bg-white shadow text-purple-600' : 'text-gray-600'
                }`}
                onClick={() => setUserType(type)}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab navigation */}
          <div className="flex border-b border-gray-200 mb-6">
            {['login', 'signup'].map((tab) => (
              <button
                key={tab}
                className={`flex-1 py-3 font-medium text-sm ${
                  activeTab === tab
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>

          {/* Error message */}
          {loginError && (
            <div className="mb-4 text-red-600 text-center font-medium">{loginError}</div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {activeTab === 'signup' && (
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  {...register('name')}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>
            )}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Password
              </label>
              <input
                {...register('password')}
                type="password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-colors shadow-lg"
            >
              {activeTab === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          {/* Social login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <GoogleLoginButton 
                onClick={() => handleSocialLogin('google')}
                className="!py-2 !rounded-lg !text-sm"
              />
              <FacebookLoginButton 
                onClick={() => handleSocialLogin('facebook')}
                className="!py-2 !rounded-lg !text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}