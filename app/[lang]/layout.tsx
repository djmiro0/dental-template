import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDictionary} from "@/lib/dictionaries";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Zahnarztpraxis",
    description: "Ihre Zahnarztpraxis in Berlin",
};

// Layout mora da prihvati params da bi prepoznao jezik
export default async function RootLayout({
                                             children,
                                             params,
                                         }: {
    children: React.ReactNode;
    params: { lang: string };
}) {
    // Čekamo params jer je u App Routeru to sada asinhrono
    const { lang } = await params;
    const dict = await getDictionary(lang as 'de' | 'en');

    return (
        <html lang={lang}>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}>
        <Navbar dict={dict} lang={lang} />
        <main className="min-h-screen">
            {children}
        </main>
        <Footer dict={dict} />
        </body>
        </html>
    );
}