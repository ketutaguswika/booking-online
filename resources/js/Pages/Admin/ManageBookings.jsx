// ManageBookings.jsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ManageBookings({ bookings }) {
    return (
        <AuthenticatedLayout>
            <div className="mb-10">
                <h1 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-2">Operational</h1>
                <h2 className="text-4xl font-light dark:text-white tracking-tighter">Order <span className="font-black italic">Manifest</span></h2>
            </div>

            {/* Filter & Search Bar khusus Booking */}
            <div className="bg-white dark:bg-white/[0.02] p-6 rounded-3xl border border-slate-200 dark:border-white/5 mb-8 flex gap-4">
                <input type="text" placeholder="Cari Kode Booking..." className="bg-transparent border-slate-200 dark:border-white/10 rounded-xl text-sm w-full focus:ring-red-600" />
                <select className="bg-transparent border-slate-200 dark:border-white/10 rounded-xl text-sm dark:text-slate-400">
                    <option>Semua Status</option>
                    <option>Pending</option>
                </select>
            </div>

            {/* Reuse Table Component dari AdminDashboard */}
            <div className="bg-white dark:bg-black/20 rounded-[2.5rem] border border-slate-200 dark:border-white/5 overflow-hidden shadow-2xl">
                 {/* Isi Tabel Booking Sama Seperti di Dashboard Utama */}
            </div>
        </AuthenticatedLayout>
    );
}