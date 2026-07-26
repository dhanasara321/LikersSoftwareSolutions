import { FaWhatsapp } from "react-icons/fa";

const phoneNumber = "918939650715";

const message = encodeURIComponent(
  "Hello Liker's Software Solution, I would like to know more about your services."
);

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 group"
    >
      {/* Hover Text */}
      <span className="hidden md:block bg-white text-[#081F5C] px-4 py-2 rounded-full shadow-xl text-sm font-semibold whitespace-nowrap opacity-0 translate-x-3 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
        Chat with us
      </span>

      {/* Button */}
      <div className="relative">

        {/* Pulse Effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30"></span>

        {/* WhatsApp Button */}
        <div className="relative w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300">
          <FaWhatsapp className="text-[38px]" />
        </div>

      </div>
    </a>
  );
}