"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
    const phoneNumber = "905466149567";
    const message = encodeURIComponent(
        "Merhaba, Panay Mimarlık hizmetleri hakkında bilgi almak istiyorum."
    );

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="WhatsApp ile iletişime geç"
        >
            <MessageCircle className="w-6 h-6" />
        </a>
    );
}
