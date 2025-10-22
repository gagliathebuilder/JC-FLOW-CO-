export default function FloatingCallButton() {
  return (
    <a
      href="tel:+19494372015"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-200 focus:ring-offset-2 focus:ring-offset-[#F3EBDD] md:hidden"
    >
      📞 Call Now
    </a>
  );
}
