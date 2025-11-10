export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      {/* Intentionally minimal navbar to avoid duplicate logo */}
      <div className="px-6 md:px-10 lg:px-14 py-4 flex items-center justify-end gap-6 text-sm opacity-80">
        <a href="#features" className="hover:opacity-100 transition">Concept</a>
        <a href="#contact" className="hover:opacity-100 transition">Contact</a>
      </div>
    </header>
  )
}
