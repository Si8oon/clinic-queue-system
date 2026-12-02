'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, Activity, FileText } from 'lucide-react';

export default function StudentDashboard() {
  const [myTicket, setMyTicket] = useState<{ id: number, name: string } | null>(null);
  const [reason, setReason] = useState<string>('General Checkup');
  const [notes, setNotes] = useState<string>(''); // <-- NEW STATE
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [queue, setQueue] = useState<any[]>([]);
  const router = useRouter();
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

  useEffect(() => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (!token) router.push('/login');
    if (role !== 'student') router.push('/dashboard/staff');
  }, [router]);

  const fetchQueue = async () => {
    try {
      const res = await fetch(`${API}/queue/1`);
      if (res.ok) setQueue(await res.json());
    } catch (e) {}
  };

  const handleBook = async () => {
    setLoading(true); setError('');
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`${API}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ slot_id: 1, reason: reason, notes: notes }) // <-- SEND NOTES
      });
      const data = await res.json();
      if (res.ok) {
        setMyTicket({ id: data.appointment_id, name: data.name });
        fetchQueue();
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to connect.');
    }
    setLoading(false);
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
  const myPosition = myTicket ? activeQueue.findIndex(q => q.appointment_id === myTicket.id) + 1 : 0;
  const estimatedWait = myPosition > 0 ? (myPosition - 1) * 10 : 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-[#6e1a3b] px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#f4b41a] rounded-xl flex items-center justify-center shadow-sm">
            <Activity className="w-6 h-6 text-[#6e1a3b]" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">USTED Clinic</h1>
        </div>
        <button onClick={logout} className="text-sm font-semibold text-[#f4b41a] hover:text-white transition">Log Out</button>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-6 mt-10">
        {myTicket ? (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-[#6e1a3b] p-8 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
              <p className="text-[#f4b41a] font-bold tracking-widest uppercase text-sm mb-2 relative z-10">Virtual Ticket</p>
              <h2 className="text-7xl font-black mb-2 relative z-10">#{myTicket.id}</h2>
              <p className="text-white/80 font-medium relative z-10">Please keep this screen open</p>
            </div>
            
            <div className="p-8">
              <div className="flex items-center justify-between py-4 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Your Position</span>
                <span className="text-xl font-bold text-[#6e1a3b]">{myPosition > 0 ? `#${myPosition}` : 'Being Served'}</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-slate-100">
                <span className="text-slate-500 font-medium">Estimated Wait</span>
                <span className="text-xl font-bold text-[#6e1a3b] flex items-center gap-1">
                  <Clock size={18} /> ~{estimatedWait} mins
                </span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="text-slate-500 font-medium">Reason</span>
                <span className="text-sm font-bold bg-slate-100 px-3 py-1 rounded-lg uppercase text-slate-700">{reason}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-[#6e1a3b] p-8 text-white">
              <h2 className="text-2xl font-bold mb-1">Clinic Consultation</h2>
              <p className="text-white/70 flex items-center gap-2 text-sm">
                <Clock size={16} /> Today, 10:00 AM - 4:00 PM
              </p>
            </div>
            <div className="p-8 space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Reason for Visit</label>
                <select 
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6e1a3b] text-slate-800 font-medium appearance-none"
                >
                  <option value="General Checkup">General Checkup</option>
                  <option value="Injury / Sprain">Injury / Sprain</option>
                  <option value="Fever / Malaria">Fever / Malaria</option>
                  <option value="Mental Health Support">Mental Health Support</option>
                  <option value="Medication Refill">Medication Refill</option>
                </select>
              </div>

              {/* NEW: Symptom Notes Text Area */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <FileText size={14} /> Describe your symptoms (Optional)
                </label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6e1a3b] text-slate-800 font-medium resize-none"
                  placeholder="E.g., I have had a severe headache and fever since last night..."
                />
              </div>

              <button onClick={handleBook} disabled={loading} 
                className="w-full bg-[#f4b41a] text-[#6e1a3b] font-bold py-4 rounded-xl hover:bg-[#e0a318] shadow-lg transition transform hover:-translate-y-0.5 disabled:bg-slate-300">
                {loading ? 'Processing...' : 'Get My Ticket'}
              </button>

              {error && (
                <div className="p-4 rounded-xl text-center font-bold text-sm border bg-red-50 text-red-700 border-red-100">
                  {error}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}