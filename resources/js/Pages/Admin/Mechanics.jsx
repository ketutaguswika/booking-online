// Mechanics.jsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
export default function Mechanics() {
    return (
        <AuthenticatedLayout>
            <div className="mb-10">
                <h1 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-2">Human Resources</h1>
                <h2 className="text-4xl font-light dark:text-white tracking-tighter">Elite <span className="font-black italic">Engineers</span></h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                    { name: 'Bambang Pamungkas', specialty: 'Engine Overhaul', jobs: 142, rating: '4.9' },
                    { name: 'Agus Kotak', specialty: 'Electrical Systems', jobs: 89, rating: '4.8' },
                ].map((m, i) => (
                    <div key={i} className="flex items-center gap-6 bg-white dark:bg-black/40 p-6 rounded-[2.5rem] border border-slate-200 dark:border-white/5 transition-all hover:scale-[1.02]">
                        <div className="w-24 h-24 bg-red-600 rounded-3xl flex items-center justify-center text-white text-3xl font-black italic shadow-xl shadow-red-600/20">
                            {m.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <h4 className="text-xl font-black text-slate-800 dark:text-white italic uppercase tracking-tighter">{m.name}</h4>
                            <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-4">{m.specialty}</p>
                            <div className="flex gap-4">
                                <div className="text-[10px] font-black text-slate-400 uppercase">Jobs: <span className="text-slate-800 dark:text-white">{m.jobs}</span></div>
                                <div className="text-[10px] font-black text-slate-400 uppercase">Rating: <span className="text-emerald-500">★ {m.rating}</span></div>
                            </div>
                        </div>
                        <button className="p-4 bg-slate-100 dark:bg-white/5 rounded-2xl hover:bg-red-600 hover:text-white transition-colors">
                            ⚙️
                        </button>
                    </div>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}