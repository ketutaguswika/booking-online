import { Link, Head } from '@inertiajs/react';
import { useState } from 'react';

const CATEGORY_LABEL = {
    fast_track: 'Fast Track',
    light_repair: 'Light Repair',
    heavy_repair: 'Heavy Repair',
};

const CATEGORY_IMAGES = {
    fast_track: 'images/img4.jpg', 
    light_repair: 'images/img3.jpg',
    heavy_repair: 'images/img1.jpg',
};

export default function Welcome({ auth, services }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const grouped = (services || []).reduce((acc, s) => {
        acc[s.category] = acc[s.category] || [];
        acc[s.category].push(s);
        return acc;
    }, {});

    return (
        <div className="bg-[#111111] text-white min-h-screen font-sans selection:bg-red-600 selection:text-white scroll-smooth">
            <Head title="S.A.C AUTO - Premium Workshop" />
            
            {/* TOP BAR */}
            <div className="hidden md:block bg-black text-[10px] py-2 px-6 border-b border-white/5 uppercase tracking-[0.2em] text-slate-400">
                <div className="max-w-7xl mx-auto flex justify-between">
                    <span>📍 Palembang, South Sumatera, Indonesia</span>
                    <span>Support: 0821-7659-8324</span>
                </div>
            </div>

            {/* NAV BAR */}
            <nav className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="bg-red-600 px-3 py-1 skew-x-[-15deg] mr-2">
                            <span className="text-white font-black italic text-2xl block skew-x-[15deg]">SAC</span>
                        </div>
                        <span className="text-xl font-black tracking-tighter uppercase hidden sm:block">Workshop</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8 font-black text-[11px] uppercase tracking-widest">
                        <Link href="/" className="text-red-500 underline underline-offset-8 decoration-2">Home</Link>
                        <a href="#layanan" className="hover:text-red-500 transition">Services</a>
                        <a href="#" className="hover:text-red-500 transition">Track Order</a>
                        <a href="#" className="hover:text-red-500 transition">Contact</a>
                        
                        <div className="h-4 w-[1px] bg-white/20 mx-2"></div>

                        {auth.user ? (
                            <div className="flex items-center gap-5">
                                <button className="text-slate-400 hover:text-red-500 transition relative group">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full border border-[#111111]"></span>
                                </button>
                                <Link href={route('dashboard')} className="bg-red-600 px-6 py-3 rounded-sm hover:bg-red-700 transition shadow-lg shadow-red-600/20">Dashboard</Link>
                            </div>
                        ) : (
                            <div className="flex items-center gap-6">
                                <Link href={route('login')} className="hover:text-red-500 transition pr-4 border-r border-white/20">Login</Link>
                                <Link href={route('register')} className="bg-red-600 px-6 py-3 rounded-sm hover:bg-red-700 transition shadow-[4px_4px_0px_rgba(220,38,38,0.3)]">Join Now</Link>
                            </div>
                        )}
                    </div>

                    {/* Hamburger Button */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white focus:outline-none p-2 bg-white/5 rounded-sm">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="md:hidden bg-black/95 border-b border-white/10 px-6 py-8 flex flex-col gap-6 font-black uppercase text-sm tracking-widest animate-in slide-in-from-top duration-300">
                        <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-red-500">Home</Link>
                        <a href="#layanan" onClick={() => setIsMenuOpen(false)}>Services</a>
                        <a href="#" onClick={() => setIsMenuOpen(false)}>Track Order</a>
                        <hr className="border-white/10" />
                        {auth.user ? (
                            <Link href={route('dashboard')} className="text-red-600">Dashboard</Link>
                        ) : (
                            <>
                                <Link href={route('login')}>Login</Link>
                                <Link href={route('register')} className="bg-red-600 text-center py-4">Join Now</Link>
                            </>
                        )}
                    </div>
                )}
            </nav>

            {/* HERO SECTION */}
            <header className="relative h-[85vh] flex items-center overflow-hidden border-b-8 border-red-600">
                <div className="absolute inset-0">
                    <img 
                        src="images/img2.jpg" 
                        className="w-full h-full object-cover opacity-60 grayscale-[30%]"
                        alt="Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                    <div className="max-w-3xl">
                        <div className="inline-block bg-red-600 text-[10px] font-black px-4 py-1 mb-4 uppercase tracking-[0.3em]">
                            Since 2026 • Professional Care
                        </div>
                        <h1 className="text-5xl md:text-[5.5rem] font-black leading-[0.9] uppercase italic tracking-tighter mb-6">
                            More Than <span className="text-red-600">20+</span> <br />
                            Engine Experts.
                        </h1>
                        <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-xl border-l-4 border-red-600 pl-6">
                            Sistem booking servis online tercepat di Palembang.<br /> Kami merawat mobil Anda seperti mobil kami sendiri.
                        </p>
                        <a href="#layanan" className="inline-block bg-red-600 hover:bg-red-700 text-white font-black px-12 py-5 uppercase tracking-widest text-sm transition-all transform hover:-translate-y-1 shadow-lg">
                            View All Services
                        </a>
                    </div>
                </div>
            </header>

            {/* SEARCH / FILTER BAR */}
            <div className="max-w-5xl mx-auto -mt-12 relative z-20 bg-white p-2 shadow-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 bg-[#f4f4f4] p-4 border border-slate-200">
                    <select className="bg-white border-slate-300 text-slate-800 font-bold text-[11px] uppercase p-3">
                        <option>Service Category</option>
                    </select>
                    <select className="bg-white border-slate-300 text-slate-800 font-bold text-[11px] uppercase p-3">
                        <option>Car Brand</option>
                    </select>
                    <select className="bg-white border-slate-300 text-slate-800 font-bold text-[11px] uppercase p-3">
                        <option>Price Range</option>
                    </select>
                    <button className="bg-red-600 font-black text-xs uppercase p-3 hover:bg-black transition text-white">Search Now</button>
                </div>
            </div>

            {/* LAYANAN */}
            <main id="layanan" className="max-w-7xl mx-auto py-24 px-6">
                <div className="flex items-center gap-4 mb-12">
                    <div className="h-[2px] w-12 bg-red-600"></div>
                    <h2 className="text-2xl font-black uppercase italic tracking-widest">Recent Services</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {Object.entries(grouped).map(([cat, items]) => (
                        <div key={cat} className="bg-[#1a1a1a] border border-white/5 group hover:border-red-600 transition-colors duration-500">
                            <div className="relative h-64 overflow-hidden">
                                <img src={CATEGORY_IMAGES[cat]} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-transform duration-700 group-hover:scale-110" alt={cat} />
                                <div className="absolute bottom-0 left-0 bg-red-600 px-4 py-1 font-black text-[10px] uppercase italic">
                                    {CATEGORY_LABEL[cat] || cat}
                                </div>
                            </div>
                            <div className="p-8 text-left">
                                <div className="space-y-4 mb-8">
                                    {items.map((svc) => (
                                        <div key={svc.id} className="flex justify-between items-center border-b border-white/10 pb-4 last:border-0 group/item">
                                            <div>
                                                <h4 className="font-bold text-slate-200 uppercase text-sm group-hover/item:text-red-500 transition">{svc.name}</h4>
                                                <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Ready to service</p>
                                            </div>
                                            <div className="bg-red-600/10 text-red-500 text-xs font-black px-3 py-1">Rp{Number(svc.price).toLocaleString('id-ID')}</div>
                                        </div>
                                    ))}
                                </div>
                                <Link href={route('register')} className="block w-full border-2 border-red-600 text-red-600 text-center font-black py-3 uppercase text-xs tracking-widest hover:bg-red-600 hover:text-white transition">
                                    Book This Category
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* FOOTER */}
            <footer className="bg-black text-white pt-20 pb-10 px-6 border-t border-white/5">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-left">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div className="flex items-center">
                            <div className="bg-red-600 px-2 py-0.5 skew-x-[-15deg] mr-2">
                                <span className="text-white font-black italic text-xl block skew-x-[15deg]">SAC</span>
                            </div>
                            <span className="text-lg font-black tracking-tighter uppercase">Workshop</span>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed uppercase tracking-wider">
                            High Performance Maintenance & Professional Auto Care Service in Palembang. We handle every car with precision.
                        </p>
                        <div className="flex gap-4">
                            <a 
                                href="https://www.instagram.com/bengkel_sac_palembang" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 hover:scale-110 transition-all duration-300 cursor-pointer group"
                            >
                                <svg className="w-5 h-5 text-slate-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.012-3.584.07-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.058-1.28.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.28-.058-1.689-.072-4.948-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            </a>
                            <a 
                                href="https://facebook.com/bengkel_sac" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 hover:scale-110 transition-all duration-300 cursor-pointer group"
                            >
                                <svg className="w-5 h-5 text-slate-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-black uppercase text-xs tracking-[0.3em] mb-8 text-red-600">Navigation</h4>
                        <ul className="space-y-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
                            <li><a href="#layanan" className="hover:text-white transition">Services</a></li>
                            <li><Link href="{route('admin.spareparts.index')}" className="hover:text-white transition">Spareparts</Link></li>
                            <li><Link href={route('register')} className="hover:text-white transition">Register</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black uppercase text-xs tracking-[0.3em] mb-8 text-red-600">Quick Links</h4>
                        <ul className="space-y-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                            <li><a href="#" className="hover:text-white transition">Track Order</a></li>
                            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Terms & Condition</a></li>
                            <li><a href="#" className="hover:text-white transition">Our Team</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black uppercase text-xs tracking-[0.3em] mb-8 text-red-600">Location</h4>
                        <div className="w-full h-48 bg-white/5 border border-white/10 rounded-sm overflow-hidden group relative">
                            <iframe
                                title="S.A.C Workshop Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3787.4341127794796!2d104.76664497472939!3d-2.9340238970422683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x545055a6086e279%3A0x26f98ba64a846fd7!2sBengkel%20S.A.C%20(Semarang%20Auto%20Car)%20Palembang!5e1!3m2!1sid!2sid!4v1778143944172!5m2!1sid!2sid"
                                width="600"
                                height="450"
                                className="w-full h-full"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                        <div className="mt-4 space-y-1">
                            <p className="text-white text-[10px] font-black uppercase tracking-widest text-left">S.A.C Workshop Palembang</p>
                            <p className="text-red-500 text-[10px] font-black italic text-left">0821-7659-8324</p>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500 text-center md:text-left">
                        © 2026 Semarang Auto Car - Developed for Academic Purposes.
                    </p>
                    <div className="flex gap-8 text-[9px] uppercase tracking-widest text-slate-600 font-bold">
                        <a href="#" className="hover:text-white transition">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}