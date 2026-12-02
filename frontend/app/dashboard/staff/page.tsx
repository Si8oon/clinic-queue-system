'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Activity, User, CheckCircle, FileText } from 'lucide-react';

interface QueueItem {
  appointment_id: number;
  user_name: string;
  index_number: string;
  status: string;
  booked_at: string;
  reason: string;
  symptom_notes: string; // <-- NEW
}

export default function StaffDashboard() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token) router.push('/login');
    if (role !== 'staff') router.push('/dashboard/student');
  }, [router]);

  const fetchQueue = async () => {
    try {
      const res = await fetch(`${API}/queue/1`);
      if (res.ok) setQueue(await res.json());
    } catch (e) {}
  };

  const callNext = async () => {
    await fetch(`${API}/call-next/1`, { method: 'POST' });
    fetchQueue();
  };

  const markServed = async (id: number) => {
    await fetch(`${API}/served/${id}`, { method: 'POST' });
    fetchQueue();
  };

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const logout = () => {
    localStorage.clear();
    router.push('/login');
  };

  const activeQueue = queue.filter(q => q.status !== 'served');
  const currentServing = queue.find(q => q.status === 'in_progress');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-[#6e1a3b] px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#f4b41a] rounded-xl flex items-center justify-center shadow-sm">
            <Activity className="w-6 h-6 text-[#6e1a3b]" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">USTED Clinic - Staff</h1>
        </div>
        <button onClick={logout} className="text-sm font-semibold text-[#f4b41a] hover:text-white transition">Log Out</button>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-10 space-y-6">
        <div className="bg-[#6e1a3b] rounded-3xl p-8 shadow-xl text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
           
           <div className="flex items-center gap-6 relative z-10">
             <div className="w-20 h-20 bg-[#f4b41a] rounded-2xl flex items-center justify-center shadow-lg">
                <User size={40} className="text-[#6e1a3b]" />
             </div>
             <div>
               <p className="text-[#f4b41a] font-bold uppercase tracking-widest text-sm mb-1">Currently Serving</p>
               <h2 className="text-4xl font-black">{currentServing ? `#${currentServing.appointment_id} - ${currentServing.user_name}` : 'Waiting...'}</h2>
               {currentServing && <p className="text-white/60 mt-1">{currentServing.reason}</p>}
             </div>
           </div>

           <button onClick={callNext} 
            className="relative z-10 bg-[#f4b41a] text-[#6e1a3b] font-black text-lg py-4 px-8 rounded-xl hover:bg-[#e0a318] shadow-lg transition transform hover:scale-105 flex items-center gap-2">
            Call Next Patient
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Live Queue</h3>
            <span className="bg-[#6e1a3b]/10 text-[#6e1a3b] px-3 py-1 rounded-full text-sm font-bold">{activeQueue.length} Waiting</span>
          </div>
          
          <div className="divide-y divide-slate-100">
            {activeQueue.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <p className="text-slate-500 font-medium">The queue is currently empty.</p>
              </div>
            ) : (
              activeQueue.map((appt, index) => (
                <div key={appt.appointment_id} className="p-5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-lg">{appt.user_name}</p>
                      <p className="text-sm text-slate-500 font-mono tracking-wider">{appt.index_number}</p>
                      
                      {/* NEW: Show Symptoms */}
                      {appt.symptom_notes && (
                        <div className="mt-2 text-sm bg-amber-50 text-amber-800 px-3 py-2 rounded-lg border border-amber-100 flex items-start gap-2 max-w-md">
                          <FileText size={16} className="mt-0.5 shrink-0" />
                          <span className="italic">"{appt.symptom_notes}"</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">{appt.reason}</div>
                    <div className="text-sm text-slate-500 flex items-center gap-1">
                      <Clock size={14} /> {appt.booked_at}
                    </div>
                    
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide
                      ${appt.status === 'booked' ? 'bg-amber-100 text-amber-700' : ''}
                      ${appt.status === 'in_progress' ? 'bg-blue-100 text-blue-700 animate-pulse' : ''}
                    `}>
                      {appt.status === 'booked' ? 'Waiting' : 'In Room'}
                    </span>

                    {appt.status === 'in_progress' && (
                      <button onClick={() => markServed(appt.appointment_id)} 
                        className="text-sm bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl hover:bg-emerald-600 transition shadow-sm">
                        Mark Served
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}