import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Hakkımda | Panay Mimarlık",
    description:
        "Ömer Panay - Panay Mimarlık kurucusu. 20 yılı aşkın mimari tasarım ve inşaat deneyimi ile hayallerinizi gerçeğe dönüştürüyoruz.",
    openGraph: {
        title: "Ömer Panay | Panay Mimarlık Kurucusu",
        description:
            "Mimari vizyonunuzu gerçeğe dönüştüren deneyimli mimar Ömer Panay hakkında bilgi edinin.",
        images: ["/panay.webp"],
    },
};

export default function HakkimdaPage() {
    return (
        <main className="min-h-screen bg-[#fafafa]">
            {/* Hero Section */}
            <section className="relative py-32 bg-[#0a0a0a]">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Image */}
                        <div className="relative">
                            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden">
                                <Image
                                    src="/panay.webp"
                                    alt="Ömer Panay - Panay Mimarlık Kurucusu"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                {/* Gold Corner Accent */}
                                <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#c9a227]" />
                            </div>
                        </div>

                        {/* Content */}
                        <div>
                            <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#c9a227]">
                                Kurucu
                            </span>
                            <h1 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
                                Ömer Panay
                            </h1>
                            <p className="mt-6 text-xl text-[#a3a3a3]">
                                Mimar & Müteahhit
                            </p>
                            <div className="mt-8 space-y-4">
                                <p className="text-lg leading-relaxed text-[#a3a3a3]">
                                    2004 yılından bu yana mimarlık ve inşaat sektöründe aktif
                                    olarak çalışıyorum. Vizyoner tasarım anlayışım ve mühendislik
                                    uzmanlığımla, her projede mükemmelliği hedefliyorum.
                                </p>
                                <p className="text-lg leading-relaxed text-[#a3a3a3]">
                                    Konut projelerinden ticari yapılara, kentsel dönüşümden
                                    restorasyona kadar geniş bir yelpazede projeler
                                    gerçekleştirdim.
                                </p>
                            </div>

                            {/* Contact CTA */}
                            <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                <a
                                    href="https://wa.me/905466149567?text=Merhaba%20Ömer%20Bey,%20sizinle%20görüşmek%20istiyorum."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 text-center text-sm font-medium tracking-wider uppercase text-[#0a0a0a] bg-[#c9a227] hover:bg-[#b8922a] transition-colors"
                                >
                                    WhatsApp İletişim
                                </a>
                                <a
                                    href="tel:+905466149567"
                                    className="px-8 py-4 text-center text-sm font-medium tracking-wider uppercase text-white border border-white/30 hover:border-white transition-colors"
                                >
                                    0546 614 95 67
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Stat 1 */}
                        <div className="p-8 bg-white border border-[#e5e5e5]">
                            <p className="font-serif text-5xl font-semibold text-[#c9a227]">
                                20+
                            </p>
                            <p className="mt-2 text-lg text-[#737373]">Yıllık Deneyim</p>
                        </div>
                        {/* Stat 2 */}
                        <div className="p-8 bg-white border border-[#e5e5e5]">
                            <p className="font-serif text-5xl font-semibold text-[#c9a227]">
                                150+
                            </p>
                            <p className="mt-2 text-lg text-[#737373]">Tamamlanan Proje</p>
                        </div>
                        {/* Stat 3 */}
                        <div className="p-8 bg-white border border-[#e5e5e5]">
                            <p className="font-serif text-5xl font-semibold text-[#c9a227]">
                                %100
                            </p>
                            <p className="mt-2 text-lg text-[#737373]">Müşteri Memnuniyeti</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#0a0a0a] mb-12">
                        Uzmanlık Alanlarım
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-6 border-l-4 border-[#c9a227]">
                            <h3 className="text-xl font-medium text-[#0a0a0a]">
                                Mimari Tasarım
                            </h3>
                            <p className="mt-2 text-[#737373]">
                                Konsept geliştirme, uygulama projeleri, 3D görselleştirme ve iç
                                mimari tasarım.
                            </p>
                        </div>
                        <div className="p-6 border-l-4 border-[#c9a227]">
                            <h3 className="text-xl font-medium text-[#0a0a0a]">
                                İnşaat & Müteahhitlik
                            </h3>
                            <p className="mt-2 text-[#737373]">
                                Anahtar teslim projeler, proje yönetimi, kalite kontrol ve
                                zamanında teslimat.
                            </p>
                        </div>
                        <div className="p-6 border-l-4 border-[#c9a227]">
                            <h3 className="text-xl font-medium text-[#0a0a0a]">
                                Kentsel Dönüşüm
                            </h3>
                            <p className="mt-2 text-[#737373]">
                                Risk analizi, hukuki danışmanlık, finansman desteği ve yeniden
                                yapılandırma.
                            </p>
                        </div>
                        <div className="p-6 border-l-4 border-[#c9a227]">
                            <h3 className="text-xl font-medium text-[#0a0a0a]">
                                Restorasyon
                            </h3>
                            <p className="mt-2 text-[#737373]">
                                Tarihi yapı analizi, koruma kurulu süreçleri, özgün malzeme
                                kullanımı.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Back to Home */}
            <section className="py-12 bg-[#fafafa] border-t border-[#e5e5e5]">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#0a0a0a] transition-colors"
                    >
                        ← Ana Sayfaya Dön
                    </Link>
                </div>
            </section>
        </main>
    );
}
