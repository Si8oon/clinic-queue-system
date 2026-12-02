'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Register() {
  // State for form fields
  const [formData, setFormData] = useState({ name: '', index_number: '', email: '', phone: '', password: '' });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert('Registration successful! Please sign in.');
        router.push('/login');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Cannot connect to server.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f8] flex items-center justify-center p-4 font-sans relative overflow-hidden py-10">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-[#eaddde] to-[#f8f6f8] z-0"></div>
      <div className="absolute top-10 left-[-10%] w-[120%] h-[30vh] bg-[#eaddde]/50 rounded-[100%] z-0"></div>

      <div className="relative z-20 w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#7a0026] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl border border-white/20">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-black text-[#1e1e2d] mb-2 tracking-tight">Create Account</h1>
          <p className="text-[#6c6c80] text-base font-medium">Join the USTED Clinic Portal</p>
        </div>

        {/* Register Card */}
        <div className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/50 relative overflow-hidden">
          
          {/* Decorative Corner Brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#7a0026] rounded-tl-3xl"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#7a0026] rounded-tr-3xl"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#7a0026] rounded-bl-3xl"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#7a0026] rounded-br-3xl"></div>

          {error && <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-xl text-center border border-red-100 font-medium relative z-30">{error}</div>}

          <form onSubmit={handleRegister} className="space-y-4 relative z-30">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                </div>
                <input type="text" onChange={(e) => setFormData({...formData, name: e.target.value})} required 
                  className="w-full pl-12 pr-4 py-3.5 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="John Doe" />
              </div>
            </div>
            
            {/* Index Number */}
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Index Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path></svg>
                </div>
                <input 
                  type="text" 
                  inputMode="numeric" 
                  maxLength={12}
                  onKeyDown={(e) => {
                    if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    setFormData({...formData, index_number: val});
                  }} 
                  required 
                  className="w-full pl-12 pr-4 py-3.5 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="e.g. 01234567" 
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <input type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} required 
                  className="w-full pl-12 pr-4 py-3.5 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="student@university.edu" />
              </div>
            </div>

            {/* Phone Number with Locked +233 */}
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Phone Number</label>
              <div className="relative flex items-center">
                <div className="absolute left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-500 font-bold mr-2 border-r border-gray-300 pr-2">+233</span>
                </div>
                
                <input 
                  type="tel" 
                  maxLength={10} // Allows for 0 + 9 digits
                  onKeyDown={(e) => {
                    if (!/[0-9]/.test(e.key) && !['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, '');
                    // Drop the leading 0 if they type it (Ghana standard)
                    if (val.startsWith('0')) val = val.substring(1);
                    // Save the full international format to the database
                    setFormData({...formData, phone: val ? `+233${val}` : ''});
                  }} 
                  required 
                  className="w-full pl-20 pr-4 py-3.5 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400 tracking-widest" 
                  placeholder="55 123 4567" 
                />
              </div>
              <p className="text-xs text-gray-400 mt-1 ml-1">Enter 9 digits (e.g., 55 123 4567)</p>
            </div>
            
            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-[#1e1e2d] mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                </div>
                <input type={showPassword ? "text" : "password"} onChange={(e) => setFormData({...formData, password: e.target.value})} required 
                  className="w-full pl-12 pr-12 py-3.5 bg-[#f8f9fc] border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#7a0026] transition text-gray-800 font-medium placeholder-gray-400" 
                  placeholder="Create a password" />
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
              Register
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-medium text-gray-500 relative z-30">
            Already have an account? <Link href="/login" className="text-[#7a0026] font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}