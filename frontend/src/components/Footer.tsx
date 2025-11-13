export default function Footer() {
  return (
    <footer className="border-t border-beige-200 bg-beige-50/80">
      <div className="container-page py-6 text-sm text-brown-700 flex flex-col sm:flex-row items-center justify-between">
        <p>? {new Date().getFullYear()} AnnapurnaAI. Ancient wisdom for modern health.</p>
        <p>Crafted with Ayurveda-inspired design.</p>
      </div>
    </footer>
  );
}
