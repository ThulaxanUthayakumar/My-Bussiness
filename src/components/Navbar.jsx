// Navbar.jsx - The top navigation bar
// React Tip: This is a "component" - a reusable piece of UI

function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600">MyBusiness</div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <a href="#home" className="hover:text-indigo-600 transition-colors">Home</a>
          <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
