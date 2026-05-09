import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Spareparts({ items }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPart, setEditingPart] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        stock: '',
        price: '',
        image: null, 
    });

    const openAddModal = () => {
        setEditingPart(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (part) => {
        setEditingPart(part);
        setData({
            name: part.name,
            stock: part.stock,
            price: part.raw_price,
            image: null, 
        });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (confirm('Apakah kamu yakin ingin menghapus sparepart ini beserta gambarnya?')) {
            router.delete(route('admin.spareparts.destroy', id));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        
        if (editingPart) {
            router.post(route('admin.spareparts.update', editingPart.id), {
                _method: 'patch',
                name: data.name,
                stock: data.stock,
                price: data.price,
                image: data.image,
            }, {
                forceFormData: true,
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        } else {
            post(route('admin.spareparts.store'), {
                forceFormData: true,
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Spareparts Inventory" />
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
                <div>
                    <h1 className="text-xs font-black uppercase tracking-[0.4em] text-red-600 mb-2">Inventory</h1>
                    <h2 className="text-4xl font-light dark:text-white tracking-tighter">Parts <span className="font-black italic">Inventory</span></h2>
                </div>
                <button 
                    onClick={openAddModal}
                    className="w-full md:w-auto bg-red-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest italic shadow-lg shadow-red-600/20 hover:scale-105 transition-transform"
                >
                    + Add New Part
                </button>
            </div>

            {/* UPDATE: Penyesuaian grid agar memuat 4 kolom di layar lebar (xl:grid-cols-4) dan jarak lebih rapat (gap-6) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.length === 0 ? (
                    <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[2rem]">
                        <p className="text-4xl mb-4">📦</p>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Inventory Kosong</p>
                    </div>
                ) : (
                    items.map((item) => (
                        <div key={item.id} className="bg-white dark:bg-[#111112] p-4 rounded-3xl border border-slate-200 dark:border-white/5 group hover:border-red-600 transition-all shadow-sm flex flex-col justify-between">
                            <div>
                                {/* UPDATE: Tinggi kontainer dikecilkan menjadi h-40 dan rounded-2xl */}
                                <div className="relative w-full h-40 bg-white rounded-2xl mb-4 flex items-center justify-center p-4 shadow-sm border border-slate-100 dark:border-transparent shrink-0 overflow-hidden group-hover:shadow-md transition-all">
                                    
                                    {/* STATUS BADGE: Lebih rapat ke sudut (top-3 left-3) */}
                                    <div className={`absolute top-3 left-3 px-2.5 py-1 skew-x-[-15deg] shadow-lg z-10 ${item.status === 'Low Stock' ? 'bg-red-600 animate-pulse' : 'bg-emerald-500'}`}>
                                        <span className="block skew-x-[15deg] text-[9px] font-black uppercase tracking-widest text-white italic">
                                            {item.status}
                                        </span>
                                    </div>

                                    {/* TOMBOL ACTION */}
                                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        <button onClick={() => openEditModal(item)} className="bg-slate-900/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[9px] font-black uppercase hover:bg-blue-600 transition-colors">Edit</button>
                                        <button onClick={() => handleDelete(item.id)} className="bg-red-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[9px] font-black uppercase hover:bg-red-700 transition-colors">Del</button>
                                    </div>

                                    {/* GAMBAR PRODUK */}
                                    {item.image_url ? (
                                        <img 
                                            src={item.image_url} 
                                            alt={item.name} 
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                                        />
                                    ) : (
                                        <div className="text-6xl group-hover:scale-110 transition-transform duration-700 ease-out opacity-50">
                                            📦
                                        </div>
                                    )}
                                </div>

                                {/* INFORMASI PRODUK: Padding disesuaikan */}
                                <div className="px-2">
                                    <h4 className="font-black text-slate-800 dark:text-white mb-1.5 uppercase italic tracking-tighter text-lg line-clamp-1">{item.name}</h4>
                                    <p className="text-2xl font-light text-red-600 mb-4">{item.price}</p>
                                </div>
                            </div>

                            {/* BARIS STOK BAWAH */}
                            <div className="flex justify-between items-center text-[9px] font-black uppercase text-slate-400 border-t border-slate-100 dark:border-white/5 pt-4 px-2 mt-2">
                                <span>Stock Quantity</span>
                                <span className={`text-xs ${item.stock < 5 ? 'text-red-600' : 'text-slate-800 dark:text-white'}`}>{item.stock} Units</span>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* MODAL FORM TAMBAH/EDIT PART */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#111112] w-full max-w-md rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-2xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black italic dark:text-white uppercase tracking-tighter">
                                {editingPart ? 'Update Part' : 'Add New Part'}
                            </h3>
                            <button onClick={() => { setIsModalOpen(false); reset(); }} className="text-slate-400 hover:text-red-600 font-bold text-xl">✕</button>
                        </div>

                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Part Photo (Optional)</label>
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    onChange={e => setData('image', e.target.files[0])}
                                    className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:uppercase file:tracking-widest file:bg-red-50 file:text-red-600 hover:file:bg-red-100 transition-colors"
                                />
                                {errors.image && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.image}</p>}
                            </div>

                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Part Name</label>
                                <input 
                                    type="text" 
                                    value={data.name} 
                                    onChange={e => setData('name', e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm dark:text-white focus:border-red-600 focus:ring-0 transition"
                                />
                                {errors.name && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.name}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Stock Level</label>
                                    <input 
                                        type="number" 
                                        value={data.stock} 
                                        onChange={e => setData('stock', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm dark:text-white focus:border-red-600 focus:ring-0 transition"
                                    />
                                    {errors.stock && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.stock}</p>}
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Price (Rp)</label>
                                    <input 
                                        type="number" 
                                        value={data.price} 
                                        onChange={e => setData('price', e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm dark:text-white focus:border-red-600 focus:ring-0 transition"
                                    />
                                    {errors.price && <p className="text-red-500 text-[10px] mt-1 font-bold uppercase">{errors.price}</p>}
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full bg-red-600 text-white font-black uppercase tracking-widest text-xs py-4 rounded-xl hover:bg-red-700 transition-colors mt-6 shadow-lg shadow-red-600/20 disabled:opacity-50"
                            >
                                {processing ? 'Uploading...' : (editingPart ? 'Save Changes' : 'Save Part')}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}