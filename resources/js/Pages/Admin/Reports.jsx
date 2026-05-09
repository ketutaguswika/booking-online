// Reports.jsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
export default function FinancialReport({ revenue_data }) {
    return (
        <AuthenticatedLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div className="lg:col-span-2 bg-white dark:bg-black/20 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5">
                    <h3 className="text-xs font-black uppercase tracking-widest text-red-600 mb-8 italic">Revenue Analytics (30 Days)</h3>
                    <div className="h-64 flex items-end gap-2 px-2">
                        {/* Contoh bar chart sederhana pakai div */}
                        {[40, 70, 45, 90, 65, 80, 95].map((h, i) => (
                            <div key={i} className="flex-1 bg-red-600/20 hover:bg-red-600 transition-all rounded-t-lg relative group" style={{ height: `${h}%` }}>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    Rp {h}jt
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="space-y-6">
                    <div className="bg-red-600 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-red-600/30">
                        <p className="text-[10px] font-black uppercase tracking-widest mb-2 opacity-60">Net Profit</p>
                        <h4 className="text-4xl font-black italic tracking-tighter mb-4">Rp 42.5M</h4>
                        <p className="text-[10px] font-bold uppercase italic">+18% Increase</p>
                    </div>
                    <div className="bg-white dark:bg-white/5 p-8 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-sm">
                        <p className="text-[10px] font-black uppercase tracking-widest mb-2 text-slate-400">Total Expenses</p>
                        <h4 className="text-3xl font-black dark:text-white italic tracking-tighter">Rp 12.1M</h4>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}