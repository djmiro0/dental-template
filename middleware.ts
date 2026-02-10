import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['de', 'en'];
const defaultLocale = 'de';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Provjeri da li putanja već ima podržani jezik
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) return;

    // Ako nema jezika (npr. samo /), preusmjeri na /de
    request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    // Izuzmi statičke fajlove (slike, favicon, api) iz preusmjeravanja
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
    ],
};