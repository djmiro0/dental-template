import Link from "next/link";

export default function Footer({ dict }: { dict: any }) {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Kontakt */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-4">{dict.footer.contactTitle}</h3>
                    <p>Musterstraße 123</p>
                    <p>10115 Berlin, Germany</p>
                    <p className="mt-4">Tel: +49 30 1234567</p>
                    <p>Email: info@zahnarzt-berlin.de</p>
                </div>

                {/* Radno vreme */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-4">{dict.footer.hoursTitle}</h3>
                    <ul className="space-y-2">
                        <li className="flex justify-between">
                            <span>{dict.footer.days.week}:</span> <span>08:00 - 18:00</span>
                        </li>
                        <li className="flex justify-between">
                            <span>{dict.footer.days.friday}:</span> <span>08:00 - 14:00</span>
                        </li>
                        <li className="flex justify-between text-red-400">
                            <span>{dict.footer.days.weekend}:</span> <span>{dict.footer.closed}</span>
                        </li>
                    </ul>
                </div>

                {/* Pravni linkovi */}
                <div>
                    <h3 className="text-white font-bold text-lg mb-4">{dict.footer.legalTitle}</h3>
                    <ul className="space-y-2">
                        <li><Link href="/de/impressum" className="hover:text-white transition">Impressum</Link></li>
                        <li><Link href="/de/datenschutz" className="hover:text-white transition">Datenschutz</Link></li>
                        <li><Link href="/de/cookies" className="hover:text-white transition">Cookies</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 border-t border-slate-800 mt-12 pt-8 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} Zahnarztpraxis Dr. Muster. {dict.footer.rights}</p>
            </div>
        </footer>
    );
}