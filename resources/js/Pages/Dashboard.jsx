import { useState } from 'react';
import { router, Link, usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

// Konfigurasi Visual untuk Admin
const STATUS_CONFIG = {
    pending: { label: 'Waiting', color: 'text-amber-400', bg: 'dark:bg-amber-400/10 bg-amber-50', border: 'dark:border-amber-400/20 border-amber-100' },
    confirmed: { label: 'Approved', color: 'text-blue-400', bg: 'dark:bg-blue-400/10 bg-blue-50', border: 'dark:border-blue-400/20 border-blue-100' },
    in_progress: { label: 'In Work', color: 'text-indigo-400', bg: 'dark:bg-indigo-400/10 bg-indigo-50', border: 'dark:border-indigo-400/20 border-indigo-100' },
    done: { label: 'Finished', color: 'text-emerald-400', bg: 'dark:bg-emerald-400/10 bg-emerald-50', border: 'dark:border-emerald-400/20 border-emerald-100' },
    cancelled: { label: 'Void', color: 'text-rose-400', bg: 'dark:bg-rose-400/10 bg-rose-50', border: 'dark:border-rose-400/20 border-rose-100' },
};

export default function Dashboard({ stats, bookings, activeBookings, totalServis, totalVehicles, total_revenue }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin';
    
    // State khusus Admin
    const [loadingId, setLoadingId] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const handleStatusChange = (bookingId, newStatus) => {
        setLoadingId(bookingId);
        router.patch(route('admin.bookings.status', bookingId), 
            { status: newStatus },
            { onFinish: () => setLoadingId(null), preserveScroll: true }
        );
    };

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard Console" />

            <div className="max-w-[1600px] mx-auto py-6 md:py-10 px-4 md:px-8">
                
                {/* 1. HEADER (Shared but Adaptive) */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-10 md:mb-12">
                    <div>
                        <h1 className="text-[10px] md:text-sm font-black uppercase tracking-[0.4em] text-red-600 mb-2">
                            {isAdmin ? 'System Administration' : 'Customer Manifest'}
                        </h1>
                        <h2 className="text-3xl md:text-4xl font-light dark:text-white tracking-tighter">
                            {isAdmin ? 'Command' : 'My'} <span className="font-black italic">{isAdmin ? 'Center' : 'Garage'}</span>
                        </h2>
                    </div>
                    {!isAdmin && (
                        <Link href={route('booking.create')}
                            className="w-full md:w-auto text-center bg-red-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest italic shadow-lg shadow-red-600/20 hover:scale-105 transition-transform">
                            + Booking Servis
                        </Link>
                    )}
                </div>

                {/* 2. KPI CARDS (Responsive Grid) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-12 md:mb-16">
                    {isAdmin ? (
                        <>
                            <KPIBox label="Revenue Stream" value={`IDR ${total_revenue || '0'}`} isRed />
                            <KPIBox label="Live Ops" value={stats.in_progress} sub="Active servicing" />
                            <KPIBox label="Requests" value={stats.pending} sub="Needs approval" />
                            <KPIBox label="Customers" value={stats.total_customers} sub="Registered user" />
                        </>
                    ) : (
                        <>
                            <KPIBox label="Total Servis" value={totalServis} />
                            <KPIBox label="Mobil Saya" value={totalVehicles} />
                            <KPIBox label="Antrean Aktif" value={activeBookings.length} isRed={activeBookings.length > 0} />
                            <div className="hidden lg:block bg-transparent border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[2rem]"></div>
                        </>
                    )}
                </div>

                {/* 3. CONTENT AREA */}
                {isAdmin ? (
                    <AdminTable 
                        bookings={bookings} 
                        searchQuery={searchQuery} 
                        setSearchQuery={setSearchQuery} 
                        handleStatusChange={handleStatusChange} 
                        loadingId={loadingId} 
                    />
                ) : (
                    <CustomerList activeBookings={activeBookings} />
                )}
            </div>
        </AuthenticatedLayout>
    );
}

/** 
 * SUB-COMPONENTS untuk keterbacaan kode (Audit Skill: Modular Code)
 */

function KPIBox({ label, value, sub, isRed = false }) {
    return (
        <div className={`p-8 rounded-[2rem] border shadow-sm transition-all group ${isRed ? 'bg-red-600 border-red-600' : 'bg-white dark:bg-white/[0.02] border-slate-200 dark:border-white/5'}`}>
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-6 ${isRed ? 'text-white/60' : 'text-slate-400'}`}>{label}</p>
            <h3 className={`text-3xl font-black italic tracking-tighter ${isRed ? 'text-white' : 'dark:text-white'}`}>{value}</h3>
            {sub && <p className={`text-[10px] font-bold mt-2 uppercase tracking-widest ${isRed ? 'text-white/80' : 'text-slate-500'}`}>{sub}</p>}
        </div>
    );
}

function AdminTable({ bookings, searchQuery, setSearchQuery, handleStatusChange, loadingId }) {
    const filtered = bookings.data.filter(b => 
        b.vehicle.plate_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-white dark:bg-black/20 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl overflow-hidden">
            <div className="p-6 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <h4 className="text-lg font-black uppercase italic tracking-widest dark:text-white">Active Manifest</h4>
                <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter plate or client..." 
                    className="h-10 px-6 bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-full text-xs font-bold dark:text-white focus:border-red-600 focus:ring-0 w-full md:w-64"
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <thead className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-y border-slate-100 dark:border-white/5">
                        <tr>
                            <th className="px-10 py-6 text-left">Unit</th>
                            <th className="px-10 py-6 text-left">Client</th>
                            <th className="px-10 py-6 text-left text-red-600">Task</th>
                            <th className="px-10 py-6 text-center">Status</th>
                            <th className="px-10 py-6 text-right">Control</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-white/[0.03]">
                        {filtered.map((booking) => (
                            <tr key={booking.id} className="group hover:bg-slate-50 dark:hover:bg-white/[0.02]">
                                <td className="px-10 py-8 text-xs font-black dark:text-white">#{booking.queue_number} / {booking.vehicle.plate_number}</td>
                                <td className="px-10 py-8 text-xs font-bold dark:text-white">{booking.user.name}</td>
                                <td className="px-10 py-8 text-xs font-black text-slate-600 dark:text-slate-400">{booking.service.name}</td>
                                <td className="px-10 py-8 text-center">
                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black border ${STATUS_CONFIG[booking.status]?.bg} ${STATUS_CONFIG[booking.status]?.color} ${STATUS_CONFIG[booking.status]?.border}`}>
                                        {STATUS_CONFIG[booking.status]?.label}
                                    </span>
                                </td>
                                <td className="px-10 py-8 text-right">
                                    <select
                                        value={booking.status}
                                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                                        className="bg-transparent border-none text-[10px] font-black uppercase text-slate-400 hover:text-red-600 focus:ring-0"
                                    >
                                        {Object.entries(STATUS_CONFIG).map(([val, cfg]) => <option key={val} value={val}>{cfg.label}</option>)}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function CustomerList({ activeBookings }) {
    if (activeBookings.length === 0) return (
        <div className="bg-white dark:bg-white/[0.02] rounded-[2.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 p-12 md:p-20 text-center">
            <p className="text-5xl mb-6">⚙️</p>
            <p className="text-sm font-black uppercase tracking-widest text-slate-400">Belum ada antrean aktif</p>
        </div>
    );

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeBookings.map((booking) => (
                <div key={booking.id} className="bg-white dark:bg-[#111112] rounded-[2rem] border border-slate-200 dark:border-white/5 p-8 flex justify-between items-center group hover:border-red-600 transition-all shadow-sm">
                    <div>
                        <p className="text-[10px] font-black text-red-600 uppercase mb-2 tracking-widest">{booking.service.name}</p>
                        <p className="text-lg font-black dark:text-white italic uppercase">{booking.vehicle.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{booking.booking_date} @ {booking.booking_time}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-3xl font-black text-red-600 italic">#{booking.queue_number}</p>
                        <div className="mt-2 inline-block px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-full text-[8px] font-black uppercase text-slate-500 tracking-[0.2em]">
                            {booking.status}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}