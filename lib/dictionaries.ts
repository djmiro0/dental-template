const dictionaries = {
    de: {
        nav: {
            services: "Leistungen",
            team: "Team",
            contact: "Kontakt"
        },
        hero: {
            title: "Ihr Lächeln ist unsere Priorität",
            cta: "Termin buchen"
        },
        info: {
            emergencyTitle: "Notdienst",
            hoursTitle: "Öffnungszeiten",
            hoursValue: "Mo-Fr 08:00 - 18:00",
            addressTitle: "Adresse",
            insuranceTitle: "Krankenkassen",
            insuranceValue: "Alle Kassen & Privat"
        },
        services: {
            mainTitle: "Unsere Leistungen",
            moreInfo: "Mehr erfahren",
            previewList: [
                { title: 'Prophylaxe', description: 'Professionelle Zahnreinigung für ein dauerhaft gesundes Lächeln.' },
                { title: 'Implantologie', description: 'Moderner Zahnersatz in höchster Qualität.' },
                { title: 'Ästhetik', description: 'Bleaching und Veneers für Ihr perfektes Aussehen.' }
            ]
        },
        booking: {
            title: "Termin online buchen",
            description: "Wählen Sie Ihr Wunschdatum. Unser Team kontaktiert Sie zur Bestätigung.",
            nameLabel: "Name",
            dateLabel: "Datum",
            submitBtn: "Jetzt reservieren",
            successMessage: "Termin erfolgreich angefragt!"
        },
        contact: {
            mapLoading: "Google Maps wird geladen..."
        },
        footer: {
            contactTitle: "Kontakt",
            hoursTitle: "Öffnungszeiten",
            legalTitle: "Rechtliches",
            closed: "Geschlossen",
            rights: "Alle Rechte vorbehalten.",
            days: {
                week: "Mo - Do",
                friday: "Fr",
                weekend: "Sa - So"
            }
        }
    },
    en: {
        nav: {
            services: "Services",
            team: "Team",
            contact: "Contact"
        },
        hero: {
            title: "Your Smile is Our Priority",
            cta: "Book Appointment"
        },
        info: {
            emergencyTitle: "Emergency",
            hoursTitle: "Opening Hours",
            hoursValue: "Mon-Fri 08:00 - 18:00",
            addressTitle: "Address",
            insuranceTitle: "Insurance",
            insuranceValue: "All Public & Private"
        },
        services: {
            mainTitle: "Our Services",
            moreInfo: "Learn more",
            previewList: [
                { title: 'Prophylaxis', description: 'Professional teeth cleaning for a lasting healthy smile.' },
                { title: 'Implantology', description: 'Modern tooth replacement of the highest quality.' },
                { title: 'Aesthetics', description: 'Bleaching and veneers for your perfect look.' }
            ]
        },
        booking: {
            title: "Book Appointment Online",
            description: "Choose your desired date. Our team will contact you for confirmation.",
            nameLabel: "Name",
            dateLabel: "Date",
            submitBtn: "Book Now",
            successMessage: "Appointment successfully requested!"
        },
        contact: {
            mapLoading: "Loading Google Maps..."
        },
        footer: {
            contactTitle: "Contact",
            hoursTitle: "Opening Hours",
            legalTitle: "Legal",
            closed: "Closed",
            rights: "All rights reserved.",
            days: {
                week: "Mon - Thu",
                friday: "Fri",
                weekend: "Sat - Sun"
            }
        }
    }
};

export const getDictionary = (lang: 'de' | 'en') => dictionaries[lang] ?? dictionaries.de;