import { Link } from '@inertiajs/react';
import { Car, Info } from 'lucide-react';
import ProgressStepper from './ProgressStepper';

export default function ActiveTicket({ booking }) {
    if (!booking) return null;

    return (
        <Link href={`/bookings/${booking.id}`} className="block group">
            <div className="bg-white rounded-[2.5rem] p-1 shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
                {/* Header Tiket */}
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white relative">
                    <div className="flex justify-between items-start relative z-10">
                        <div>
                            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-black uppercase">
                                {booking.category_name}
                            </span>
                            <div className="text-7xl font-black mt-4 tracking-tighter tabular-nums">
                                {booking.queue_number}
                            </div>
                        </div>
                        <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm text-[10px] font-bold uppercase">
                            Klik untuk detail
                        </div>
                    </div>
                    <Car className="absolute -right-8 -bottom-8 w-48 h-48 text-white opacity-10 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                </div>

                {/* Progress Stepper dikirim ke file terpisah lagi */}
                <div className="p-8">
                    <ProgressStepper status={booking.status} />
                </div>
            </div>
        </Link>
    );
}