"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

export default function Navbar({ dict, lang }: { dict: any, lang: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Funkcija za promenu jezika u URL-u
    const toggleLang = () => {
        const newLang = lang === 'de' ? 'en' : 'de';
        return pathname.replace(`/${lang}`, `/${newLang}`);
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    {/* Logo */}
                    <Link href={`/${lang}`} className="text-2xl font-bold text-blue-600">
                        Zahnarzt<span className="text-slate-700">Praxis</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href={`/${lang}/services`} className="hover:text-blue-600 transition">{dict.nav.services}</Link>
                        <Link href={`/${lang}/team`} className="hover:text-blue-600 transition">{dict.nav.team}</Link>
                        <Link href={`/${lang}/contact`} className="hover:text-blue-600 transition">{dict.nav.contact}</Link>

                        <Link href={toggleLang()} className="flex items-center gap-1 text-sm font-medium border px-2 py-1 rounded hover:bg-slate-50">
                            <Globe size={16} /> {lang === 'de' ? 'EN' : 'DE'}
                        </Link>

                        <Link href={`/${lang}/booking`} className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700">
                            {dict.hero.cta}
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-b p-4 space-y-4">
                    <Link href={`/${lang}/services`} className="block">{dict.nav.services}</Link>
                    <Link href={`/${lang}/team`} className="block">{dict.nav.team}</Link>
                    <Link href={toggleLang()} className="block font-bold">Switch to {lang === 'de' ? 'English' : 'Deutsch'}</Link>
                </div>
            )}
        </nav>
    );
}