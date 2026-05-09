import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Services({ services }) {
    return (
        <AuthenticatedLayout>
            <Head title="Service Price List" />

            <div className="mb-10">
                <h1 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-2">Master Data</h1>
                <h2 className="text-4xl font-light dark:text-white tracking-tighter">
                    Service <span className="font-black italic">Price List</span>
                </h2>
            </div>

            <div className="bg-white dark:bg-[#111112] rounded-[2.5rem] border border-slate-200 dark:border-white/5 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-slate-100 dark:border-white/5">
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Service Name</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Price</th>
                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map((service) => (
                            <tr key={service.id} className="group hover:bg-slate-50 dark:hover:bg-white/[0.01] transition-colors">
                                <td className="px-8 py-6">
                                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tight italic">
                                        {service.name}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-[10px] font-black px-3 py-1 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-lg uppercase italic">
                                        {service.category.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-lg font-light text-red-600 tracking-tighter">
                                        Rp {new Intl.NumberFormat('id-ID').format(service.price)}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${
                                        service.is_active 
                                        ? 'bg-emerald-500/10 text-emerald-500' 
                                        : 'bg-red-500/10 text-red-500'
                                    }`}>
                                        {service.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}