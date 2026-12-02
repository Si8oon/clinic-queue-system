'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const [indexNumber, setIndexNumber] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 1. HARDCODED ADMIN LOGIN (For your demo)
    if (indexNumber === '0000' && password === 'admin123') {
      localStorage.setItem('token', 'admin-master-token');
      localStorage.setItem('role', 'staff');
      router.push('/dashboard/staff');
      return; // Stop execution so it doesn't check the database
    }

    // 2. STUDENT LOGIN (Checks Database)
    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index_number: indexNumber, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        
        // Route based on role
        if (data.role === 'staff') {
          router.push('/dashboard/staff');
        } else {
          router.push('/dashboard/student');
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Cannot connect to server.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f8] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 left-0 w-full h-[40vh] bg-gradient-to-b from-[#eaddde] to-[#f8f6f8] z-0"></div>
      <div className="absolute top-10 left-[-10%] w-[120%] h-[30vh] bg-[#eaddde]/50 rounded-[100%] z-0"></div>
      <div className="absolute top-[30vh] left-0 w-full h-[20vh] bg-gradient-to-b from-[#f8f6f8] to-transparent z-10"></div>

      <div className="relative z-20 w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#7a0026] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-white/20">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-black text-[#1e1e2d] mb-2 tracking-tight">Welcome Back</h1>
          <p className="text-[#6c6c80] text-base font-medium">Log in to USTED Clinic</p>
        </div>

        {/* Login Card */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/50 relative overflow-hidden">
          
          {/* Decorative Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#7a0026] rounded-tl-3xl"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#7a0026] rounded-tr-3xl"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#7a0026] rounded-bl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#7a0026] rounded-br-3xl"></div>

          {error && <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-xl text-center border border-red-100 font-medium relative z-30">{error}</div>}

          <form onSubmit={handleLogin} className="space-y-5 relative z-30">
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Index Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                </div>
                <input 
                  type="text" 
                  inputMode="numeric" 
                  pattern="[0-9]*"
                  maxLength={12}
                  onKeyDown={(e) => {
                    if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    setIndexNumber(val);
                  }} 
                  required 
                  className="w-full pl-12 pr-4 py-4 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="e.g. 01234567" 
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  className="w-full pl-12 pr-12 py-4 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="Enter your password" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-[#7a0026] text-white font-bold py-4 rounded-2xl hover:bg-[#5c001c] transition shadow-lg shadow-[#7a0026]/30 flex items-center justify-center gap-2 mt-4">
              Sign In
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-gray-500 relative z-30">
            Don't have an account? <Link href="/register" className="text-[#7a0026] font-bold hover:underline">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}