export default function StatCard({ title, value, icon: Icon, colorClass }) {
    return (
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClass}`}>
                <Icon size={24} />
            </div>
            <div>
                <div className="text-2xl font-black text-slate-800">{value}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</div>
            </div>
        </div>
    );
}