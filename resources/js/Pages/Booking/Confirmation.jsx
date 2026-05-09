import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Confirmation({ booking }) {
    return (
        <AuthenticatedLayout>
            <div className="max-w-md mx-auto py-16 px-4 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">✅</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">Booking Berhasil!</h1>
                <p className="text-gray-500 text-sm mb-8">Nomor antrean kamu sudah terdaftar</p>

                <div className="bg-blue-600 text-white rounded-2xl p-6 mb-6">
                    <p className="text-sm opacity-80 mb-1">Nomor Antrean</p>
                    <p className="text-5xl font-black tracking-widest">{booking.queue_number}</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 text-left space-y-3 border mb-8">
                    <Detail label="Layanan" value={booking.service.name} />
                    <Detail label="Kendaraan" value={`${booking.vehicle.brand} ${booking.vehicle.model}`} />
                    <Detail label="Plat" value={booking.vehicle.plate_number} />
                    <Detail label="Tanggal" value={booking.booking_date} />
                    <Detail label="Jam" value={booking.booking_time} />
                    <Detail label="Status" value="Menunggu Konfirmasi" badge />
                </div>

                <Link href={route("dashboard")}
                    className="block w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">
                    Kembali ke Dashboard
                </Link>
            </div>
        </AuthenticatedLayout>
    );
}

function Detail({ label, value, badge }) {
    return (
        <div className="flex justify-between text-sm">
            <span className="text-gray-500">{label}</span>
            {badge
                ? <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-0.5 rounded-full">{value}</span>
                : <span className="font-medium text-gray-800">{value}</span>}
        </div>
    );
}
