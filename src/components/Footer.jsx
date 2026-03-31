// Footer.jsx - The bottom section of the page

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-white mb-1">MyBusiness</div>
            <p className="text-sm">Building the future, together.</p>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} MyBusiness. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
