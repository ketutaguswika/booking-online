import { useState } from "react";
import { useForm, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

const STEPS = ["Pilih Layanan", "Kendaraan & Jadwal", "Konfirmasi"];

const TIME_SLOTS = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
    "15:00", "15:30", "16:00",
];

const CATEGORY_LABEL = {
    fast_track: "Fast Track",
    light_repair: "Light Repair",
    heavy_repair: "Heavy Repair",
};

export default function BookingIndex({ services, vehicles }) {
    const [step, setStep] = useState(0);
    const [showNewVehicleForm, setShowNewVehicleForm] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        service_id: null,
        vehicle_id: null,
        new_vehicle: { brand: "", model: "", plate_number: "", year: "" },
        booking_date: "",
        booking_time: "",
        notes: "",
    });

    const selectedService = services.find((s) => s.id === data.service_id);
    const selectedVehicle = vehicles.find((v) => v.id === data.vehicle_id);

    const grouped = services.reduce((acc, s) => {
        acc[s.category] = acc[s.category] || [];
        acc[s.category].push(s);
        return acc;
    }, {});

    const canNext = () => {
        if (step === 0) return !!data.service_id;
        if (step === 1) {
            const hasVehicle = data.vehicle_id || (
                showNewVehicleForm &&
                data.new_vehicle.brand &&
                data.new_vehicle.model &&
                data.new_vehicle.plate_number &&
                data.new_vehicle.year
            );
            return hasVehicle && data.booking_date && data.booking_time;
        }
        return true;
    };

    const handleSubmit = () => {
        post(route("booking.store"));
    };

    return (
        <AuthenticatedLayout>
            <div className="max-w-2xl mx-auto py-10 px-4">
                {/* Stepper */}
                <div className="flex items-center justify-between mb-10">
                    {STEPS.map((label, i) => (
                        <div key={i} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm
                                    ${i < step ? "bg-blue-600 text-white" : i === step ? "bg-blue-600 text-white ring-4 ring-blue-100" : "bg-gray-200 text-gray-500"}`}>
                                    {i < step ? "✓" : i + 1}
                                </div>
                                <span className={`text-xs mt-1 font-medium ${i === step ? "text-blue-600" : "text-gray-400"}`}>
                                    {label}
                                </span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < step ? "bg-blue-600" : "bg-gray-200"}`} />
                            )}
                        </div>
                    ))}
                </div>

                {/* STEP 1 — Pilih Layanan */}
                {step === 0 && (
                    <div>
                        <h2 className="text-xl font-bold mb-1">Pilih Layanan</h2>
                        <p className="text-gray-500 text-sm mb-6">Pilih jenis servis yang kamu butuhkan</p>
                        {Object.entries(grouped).map(([cat, items]) => (
                            <div key={cat} className="mb-6">
                                <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">
                                    {CATEGORY_LABEL[cat] || cat}
                                </p>
                                <div className="space-y-3">
                                    {items.map((s) => (
                                        <div key={s.id}
                                            onClick={() => setData("service_id", s.id)}
                                            className={`border rounded-xl p-4 cursor-pointer transition-all
                                                ${data.service_id === s.id
                                                    ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                                                    : "border-gray-200 hover:border-blue-300"}`}>
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-semibold text-gray-800">{s.name}</p>
                                                    <p className="text-sm text-gray-500 mt-0.5">{s.description}</p>
                                                    <p className="text-xs text-gray-400 mt-1">⏱ Estimasi {s.duration_minutes} menit</p>
                                                </div>
                                                <p className="text-blue-600 font-bold text-sm ml-4 whitespace-nowrap">
                                                    Rp {Number(s.price).toLocaleString("id-ID")}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* STEP 2 — Kendaraan & Jadwal */}
                {step === 1 && (
                    <div>
                        <h2 className="text-xl font-bold mb-1">Kendaraan & Jadwal</h2>
                        <p className="text-gray-500 text-sm mb-6">Pilih kendaraan dan waktu kedatangan</p>

                        {/* Pilih Kendaraan */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Kendaraan</label>
                            {vehicles.length > 0 && (
                                <div className="space-y-2 mb-3">
                                    {vehicles.map((v) => (
                                        <div key={v.id}
                                            onClick={() => { setData("vehicle_id", v.id); setShowNewVehicleForm(false); }}
                                            className={`border rounded-xl p-3 cursor-pointer transition-all
                                                ${data.vehicle_id === v.id
                                                    ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                                                    : "border-gray-200 hover:border-blue-300"}`}>
                                            <p className="font-semibold text-sm">{v.brand} {v.model}</p>
                                            <p className="text-xs text-gray-500">{v.plate_number} • {v.year}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <button
                                type="button"
                                onClick={() => { setShowNewVehicleForm(!showNewVehicleForm); setData("vehicle_id", null); }}
                                className="text-sm text-blue-600 font-medium hover:underline">
                                + Tambah kendaraan baru
                            </button>

                            {showNewVehicleForm && (
                                <div className="mt-3 grid grid-cols-2 gap-3">
                                    {[
                                        { key: "brand", label: "Merek", placeholder: "Toyota" },
                                        { key: "model", label: "Model", placeholder: "Avanza" },
                                        { key: "plate_number", label: "Plat Nomor", placeholder: "B 1234 XYZ" },
                                        { key: "year", label: "Tahun", placeholder: "2020" },
                                    ].map(({ key, label, placeholder }) => (
                                        <div key={key}>
                                            <label className="text-xs font-medium text-gray-600">{label}</label>
                                            <input
                                                type="text"
                                                placeholder={placeholder}
                                                value={data.new_vehicle[key]}
                                                onChange={(e) => setData("new_vehicle", { ...data.new_vehicle, [key]: e.target.value })}
                                                className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Pilih Tanggal */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Tanggal Servis</label>
                            <input
                                type="date"
                                min={new Date().toISOString().split("T")[0]}
                                value={data.booking_date}
                                onChange={(e) => setData("booking_date", e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        {/* Pilih Waktu */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Jam Kedatangan</label>
                            <div className="grid grid-cols-5 gap-2">
                                {TIME_SLOTS.map((t) => (
                                    <button key={t} type="button"
                                        onClick={() => setData("booking_time", t)}
                                        className={`py-2 rounded-lg text-sm font-medium transition-all
                                            ${data.booking_time === t
                                                ? "bg-blue-600 text-white"
                                                : "bg-gray-100 text-gray-700 hover:bg-blue-50"}`}>
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Catatan */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Catatan <span className="font-normal text-gray-400">(opsional)</span></label>
                            <textarea
                                rows={3}
                                placeholder="Contoh: AC kurang dingin, rem berdecit..."
                                value={data.notes}
                                onChange={(e) => setData("notes", e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                    </div>
                )}

                {/* STEP 3 — Konfirmasi */}
                {step === 2 && (
                    <div>
                        <h2 className="text-xl font-bold mb-1">Konfirmasi Booking</h2>
                        <p className="text-gray-500 text-sm mb-6">Pastikan semua data sudah benar</p>

                        <div className="bg-gray-50 rounded-2xl p-5 space-y-4 border border-gray-200">
                            <Row label="Layanan" value={selectedService?.name} />
                            <Row label="Kategori" value={CATEGORY_LABEL[selectedService?.category]} />
                            <Row label="Estimasi Waktu" value={`${selectedService?.duration_minutes} menit`} />
                            <Row label="Harga" value={`Rp ${Number(selectedService?.price).toLocaleString("id-ID")}`} />
                            <hr />
                            <Row
                                label="Kendaraan"
                                value={
                                    selectedVehicle
                                        ? `${selectedVehicle.brand} ${selectedVehicle.model} • ${selectedVehicle.plate_number}`
                                        : `${data.new_vehicle.brand} ${data.new_vehicle.model} • ${data.new_vehicle.plate_number}`
                                }
                            />
                            <Row label="Tanggal" value={data.booking_date} />
                            <Row label="Jam" value={data.booking_time} />
                            {data.notes && <Row label="Catatan" value={data.notes} />}
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                    <button
                        type="button"
                        onClick={() => setStep((s) => s - 1)}
                        className={`px-5 py-2.5 rounded-xl font-medium text-gray-600 border border-gray-300 hover:bg-gray-50 transition
                            ${step === 0 ? "invisible" : ""}`}>
                        ← Kembali
                    </button>

                    {step < 2 ? (
                        <button
                            type="button"
                            onClick={() => setStep((s) => s + 1)}
                            disabled={!canNext()}
                            className="px-6 py-2.5 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition">
                            Lanjut →
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSubmit}
                            disabled={processing}
                            className="px-6 py-2.5 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 transition">
                            {processing ? "Memproses..." : "✓ Konfirmasi Booking"}
                        </button>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function Row({ label, value }) {
    return (
        <div className="flex justify-between text-sm">
            <span className="text-gray-500">{label}</span>
            <span className="font-medium text-gray-800 text-right max-w-[60%]">{value}</span>
        </div>
    );
}