'use client';
import { useState, useEffect } from 'react';

interface QueueItem {
  appointment_id: number;
  user_name: string;
  status: string;
}

export default function TVDisplay() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:5000';

  useEffect(() => {
    const fetchQueue = async () => {
      const res = await fetch(`${API}/queue/1`);
      if (res.ok) setQueue(await res.json());
    };
    fetchQueue();
    const interval = setInterval(fetchQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const current = queue.find(q => q.status === 'in_progress');
  const nextUp = queue.filter(q => q.status === 'booked').slice(0, 3);

  return (
    <div className="min-h-screen bg-[#4a0f26] flex flex-col justify-between p-12 text-white font-sans overflow-hidden">
      
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#f4b41a] rounded-xl flex items-center justify-center">
            <svg className="w-7 h-7 text-[#4a0f26]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          </div>
          <h1 className="text-2xl font-bold tracking-widest text-[#f4b41a]">USTED CLINIC</h1>
        </div>
        <div className="text-xl font-mono text-white/50">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-12">
        <h2 className="text-3xl font-bold text-white/50 tracking-[0.3em] uppercase mb-8">Now Serving</h2>
        
        {current ? (
          <div className="text-center animate-in zoom-in duration-500">
            <div className="text-[14rem] font-black leading-none text-[#f4b41a] drop-shadow-[0_0_50px_rgba(244,180,26,0.3)]">
              #{current.appointment_id}
            </div>
            <div className="text-6xl font-black mt-4 uppercase tracking-tight">
              {current.user_name}
            </div>
          </div>
        ) : (
          <div className="text-7xl font-black text-white/20 tracking-wider">
            PLEASE WAIT
          </div>
        )}
      </div>

      <div className="border-t border-white/10 pt-6">
        <p className="text-white/40 font-bold uppercase tracking-widest mb-4">Up Next</p>
        <div className="grid grid-cols-3 gap-6">
          {nextUp.map((q, i) => (
            <div key={q.appointment_id} className="bg-white/5 rounded-2xl p-6 border border-white/10 flex items-center gap-4">
              <div className="text-4xl font-black text-white/30">{i + 1}</div>
              <div>
                <div className="text-2xl font-bold text-white">#{q.appointment_id}</div>
                <div className="text-white/60 font-medium">{q.user_name}</div>
              </div>
            </div>
          ))}
          {nextUp.length === 0 && (
            <div className="col-span-3 text-white/30 italic">No one else in the queue.</div>
          )}
        </div>
      </div>

    </div>
  );
}
