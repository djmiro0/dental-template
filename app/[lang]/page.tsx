import Hero from "@/components/Hero";
import BookingForm from "@/components/BookingForm";
import { getDictionary } from "@/lib/dictionaries";
import { ShieldCheck, Clock, MapPin, Phone } from 'lucide-react';

export default async function HomePage({ params }: { params: { lang: string } }) {
    const { lang } = await params;
    const dict = await getDictionary(lang as 'de' | 'en');

    return (
        <div>
            <Hero dict={dict} />

            {/* Quick Info Bar - Koristimo dict.info ključeve */}
            <section className="bg-white py-8 border-b">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6">
                    <InfoCard
                        icon={<Phone className="text-blue-600" />}
                        title={dict.info.emergencyTitle}
                        value="+49 30 1234567"
                        color="bg-blue-50"
                    />
                    <InfoCard
                        icon={<Clock className="text-blue-600" />}
                        title={dict.info.hoursTitle}
                        value={dict.info.hoursValue}
                        color="bg-slate-50"
                    />
                    <InfoCard
                        icon={<MapPin className="text-blue-600" />}
                        title={dict.info.addressTitle}
                        value="Musterstr. 123, Berlin"
                        color="bg-slate-50"
                    />
                    <InfoCard
                        icon={<ShieldCheck className="text-green-600" />}
                        title={dict.info.insuranceTitle}
                        value={dict.info.insuranceValue}
                        color="bg-green-50"
                    />
                </div>
            </section>

            {/* Services Preview - Tekst dolazi iz niza dict.services.list */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-12">{dict.services.mainTitle}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {dict.services.previewList.map((service: any, i: number) => (
                            <div key={i} className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
                                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                                <p className="text-slate-600 mb-6">{service.description}</p>
                                <button className="text-blue-600 font-medium hover:underline">
                                    {dict.services.moreInfo} →
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Booking - Koristimo dict.booking ključeve */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">{dict.booking.title}</h2>
                        <p className="text-slate-600 mb-8">{dict.booking.description}</p>
                        <BookingForm dict={dict} />
                    </div>
                    <div className="h-[400px] bg-slate-200 rounded-2xl flex items-center justify-center italic text-slate-500">
                        {dict.contact.mapLoading}
                    </div>
                </div>
            </section>
        </div>
    );
}

function InfoCard({ icon, title, value, color }: { icon: any, title: string, value: string, color: string }) {
    return (
        <div className={`flex items-center gap-4 p-4 rounded-lg ${color}`}>
            {icon}
            <div>
                <p className="text-xs uppercase text-slate-500 font-bold">{title}</p>
                <p className="font-semibold">{value}</p>
            </div>
        </div>
    );
}