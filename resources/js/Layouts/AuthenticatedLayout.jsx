import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Dropdown from '@/Components/Dropdown';

export default function AuthenticatedLayout({ children }) {
    const user = usePage().props.auth.user;
    const isAdmin = user.role === 'admin';
    
    // Logika Sidebar: di Desktop default buka, di Mobile default tutup
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
    const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) { 
            root.classList.add('dark'); 
            localStorage.setItem('theme', 'dark'); 
        } else { 
            root.classList.remove('dark'); 
            localStorage.setItem('theme', 'light'); 
        }
    }, [isDark]);

    // Komponen NavItem dengan integrasi Route Laravel
    const NavItem = ({ href, icon, label, active = false }) => (
        <Link 
            href={href} 
            className={`flex items-center gap-4 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 group
                ${active 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'}`}
        >
            <div className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-red-500'} transition-colors shrink-0`}>
                {icon}
            </div>
            {/* Teks hanya muncul jika sidebar terbuka */}
            <span className={`transition-all duration-300 overflow-hidden whitespace-nowrap ${isSidebarOpen ? 'opacity-100 w-auto' : 'opacity-0 w-0'}`}>
                {label}
            </span>
        </Link>
    );

    return (
        <div className="min-h-screen flex transition-colors duration-500 bg-slate-50 dark:bg-[#0a0a0c]">
            
            {/* OVERLAY UNTUK MOBILE (Jika sidebar terbuka di layar kecil) */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside className={`fixed inset-y-0 left-0 z-50 ${isSidebarOpen ? 'w-72 translate-x-0' : 'w-20 -translate-x-full lg:translate-x-0'} 
                bg-white dark:bg-[#111112] border-r border-slate-200 dark:border-white/5 
                transition-all duration-300 ease-in-out lg:relative shadow-2xl lg:shadow-none`}>
                
                <div className="flex flex-col h-full overflow-hidden">
                    
                    <div className="h-20 flex items-center justify-between px-6 border-b border-slate-100 dark:border-white/5">
                        <div className={`flex items-center transition-opacity duration-300 ${!isSidebarOpen && 'lg:opacity-0 lg:hidden'}`}>
                            <div className="bg-red-600 px-2 py-0.5 skew-x-[-15deg] mr-2 text-white font-black italic text-xl">
                                <span className="block skew-x-[15deg]">SAC</span>
                            </div>
                            <span className="text-[10px] font-black tracking-tighter uppercase dark:text-white">
                                {isAdmin ? 'Admin Dashboard' : 'Customer Panel'}
                            </span>
                        </div>
                        <button 
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 transition-colors"
                        >
                            {isSidebarOpen ? '❮' : '❯'}
                        </button>
                    </div>

                    <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto custom-scrollbar">
                        
                        <div className={`text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2 mt-4 ${!isSidebarOpen && 'lg:hidden'}`}>Main</div>
                        <NavItem 
                            label="Dashboard" 
                            href={isAdmin ? route('admin.dashboard') : route('dashboard')} 
                            active={isAdmin ? route().current('admin.dashboard') : route().current('dashboard')} 
                            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>} 
                        />

                        {/* PENAMBAHAN: Membungkus menu Admin dengan isAdmin */}
                        {isAdmin && (
                            <>
                                <div className={`text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2 mt-6 ${!isSidebarOpen && 'lg:hidden'}`}>Operational</div>
                                <NavItem 
                                    label="Manage Bookings" 
                                    href={route('admin.bookings.index')} 
                                    active={route().current('admin.bookings.index')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} 
                                />
                                <NavItem 
                                    label="Spareparts Stock" 
                                    href={route('admin.spareparts.index')} 
                                    active={route().current('admin.spareparts.index')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>} 
                                />

                                <div className={`text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2 mt-6 ${!isSidebarOpen && 'lg:hidden'}`}>Data Master</div>
                                <NavItem 
                                    label="Mechanic List" 
                                    href={route('admin.mechanics.index')} 
                                    active={route().current('admin.mechanics.index')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>} 
                                />
                                <NavItem 
                                    label="Services Price" 
                                    href={route('admin.services.index')} 
                                    active={route().current('admin.services.index')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} 
                                />

                                <div className={`text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2 mt-6 ${!isSidebarOpen && 'lg:hidden'}`}>Reports</div>
                                <NavItem 
                                    label="Financial Report" 
                                    href={route('admin.reports.index')} 
                                    active={route().current('admin.reports.index')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>} 
                                />
                            </>
                        )}

                        {/* PENAMBAHAN: Membungkus menu Customer dengan !isAdmin (bukan admin) */}
                        {!isAdmin && (
                            <>
                                <div className={`text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-2 mt-6 ${!isSidebarOpen && 'lg:hidden'}`}>My Garage</div>
                                <NavItem 
                                    label="Book New Service" 
                                    href={route('booking.create')} 
                                    active={route().current('booking.create')}
                                    icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>} 
                                />
                            </>
                        )}

                    </nav>

                    {/* Bottom User Area */}
                    <div className="p-4 border-t border-slate-100 dark:border-white/5">
                        <div className={`bg-slate-50 dark:bg-white/5 rounded-2xl p-4 flex items-center transition-all duration-300 ${!isSidebarOpen ? 'justify-center' : 'gap-3'}`}>
                            <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white italic font-black text-xs shrink-0 shadow-lg shadow-red-600/20">
                                {user.name.charAt(0)}
                            </div>
                            {isSidebarOpen && (
                                <div className="overflow-hidden">
                                    {/* PENAMBAHAN: Label Role dinamis agar customer tidak disebut "Mekanik" */}
                                    <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">
                                        {isAdmin ? 'Administrator' : 'Customer'}
                                    </p>
                                    <p className="text-xs font-bold dark:text-white truncate">{user.name}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                <header className="h-20 bg-white/80 dark:bg-[#111112]/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 px-8 flex items-center justify-between sticky top-0 z-40 transition-colors">
                    {/* Hamburger Button untuk layar kecil */}
                    <button 
                        onClick={() => setIsSidebarOpen(true)} 
                        className={`p-2 bg-slate-100 dark:bg-white/5 rounded-lg text-slate-500 lg:hidden ${isSidebarOpen && 'hidden'}`}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>

                    <div className="flex items-center gap-4 ml-auto">
                        <button onClick={() => setIsDark(!isDark)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-amber-400 transition-transform hover:scale-110">
                            {isDark ? '🌙' : '☀️'}
                        </button>
                        <div className="h-8 w-[1px] bg-slate-200 dark:bg-white/10 mx-2"></div>
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-red-600 transition-colors">
                                    <span className="hidden sm:inline italic">Options</span>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content contentClasses="bg-white dark:bg-[#1a1a1c] border dark:border-white/5 rounded-2xl shadow-2xl">
                                <Dropdown.Link href={route('profile.edit')}>Profile Settings</Dropdown.Link>
                                <Dropdown.Link href={route('logout')} method="post" as="button" className="text-red-600">Log Out</Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                <main className="p-8 flex-1 overflow-y-auto custom-scrollbar">
                    {children}
                </main>
            </div>
        </div>
    );
}