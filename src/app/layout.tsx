import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://panaymimarlik.netlify.app"),
    title: {
        template: "%s | Panay Mimarlık",
        default: "Panay Mimarlık | Mimarlık & Müteahhitlik",
    },
    description:
        "Panay Mimarlık - 20 yılı aşkın deneyimimizle hayallerinizi inşa ediyoruz. Mimari tasarım, inşaat, kentsel dönüşüm ve restorasyon hizmetleri. İstanbul.",
    keywords: [
        "mimarlık",
        "müteahhitlik",
        "inşaat",
        "tasarım",
        "villa",
        "kentsel dönüşüm",
        "restorasyon",
        "istanbul",
        "panay",
        "mimar",
        "ev yapımı",
        "tadilat",
    ],
    authors: [{ name: "Ömer Panay", url: "https://panaymimarlik.netlify.app/hakkimda" }],
    creator: "Ömer Panay",
    publisher: "Panay Mimarlık",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "tr_TR",
        url: "https://panaymimarlik.netlify.app",
        siteName: "Panay Mimarlık",
        title: "Panay Mimarlık | Hayalleri İnşa Ediyoruz",
        description:
            "20 yılı aşkın deneyimimizle mimari tasarım, inşaat ve kentsel dönüşüm projelerinizde yanınızdayız.",
        images: [
            {
                url: "/panay.webp",
                width: 1200,
                height: 630,
                alt: "Panay Mimarlık",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Panay Mimarlık | Mimarlık & Müteahhitlik",
        description:
            "20 yılı aşkın deneyimimizle mimari tasarım ve inşaat projelerinizde yanınızdayız.",
        images: ["/panay.webp"],
    },
    verification: {
        // Add your verification codes when you have them
        // google: "your-google-verification-code",
    },
    alternates: {
        canonical: "https://panaymimarlik.netlify.app",
    },
    icons: {
        icon: "/favicon.ico",
    },
};

// JSON-LD Schema for Organization
const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Panay Mimarlık",
    url: "https://panaymimarlik.netlify.app",
    logo: "https://panaymimarlik.netlify.app/panay.webp",
    description:
        "20 yılı aşkın deneyimimizle mimari tasarım, inşaat ve kentsel dönüşüm hizmetleri.",
    address: {
        "@type": "PostalAddress",
        addressLocality: "İstanbul",
        addressCountry: "TR",
    },
    contactPoint: {
        "@type": "ContactPoint",
        telephone: "+90-546-614-9567",
        contactType: "customer service",
        email: "omerpanay10@gmail.com",
        availableLanguage: ["Turkish"],
    },
    founder: {
        "@type": "Person",
        name: "Ömer Panay",
    },
    sameAs: [],
};

// JSON-LD Schema for LocalBusiness
const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Architect",
    name: "Panay Mimarlık",
    image: "https://panaymimarlik.netlify.app/panay.webp",
    telephone: "+90-546-614-9567",
    email: "omerpanay10@gmail.com",
    address: {
        "@type": "PostalAddress",
        addressLocality: "İstanbul",
        addressCountry: "TR",
    },
    priceRange: "$$",
    openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(organizationSchema),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(localBusinessSchema),
                    }}
                />
            </head>
            <body className="font-sans antialiased">{children}</body>
        </html>
    );
}
