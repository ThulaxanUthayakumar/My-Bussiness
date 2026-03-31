// Hero.jsx - The big banner section at the top of the page
// React Tip: Components can return any HTML wrapped in one parent element

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white pt-20"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <span className="inline-block bg-indigo-100 text-indigo-700 text-sm font-semibold px-4 py-1 rounded-full mb-6">
          🚀 Now Live
        </span>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Build Something <br />
          <span className="text-indigo-600">Amazing Today</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          We help businesses grow with modern tools, clean design, and powerful features. 
          Start your journey with us today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#features"
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Explore Features
          </a>
          <a
            href="#contact"
            className="border-2 border-indigo-200 text-indigo-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-indigo-50 transition-colors"
          >
            Contact Us
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
          {[
            { number: "10K+", label: "Customers" },
            { number: "99%", label: "Uptime" },
            { number: "4.9★", label: "Rating" },
          ].map((stat) => (
            // React Tip: .map() lets you loop through a list and create UI for each item
            // "key" is required by React when rendering lists
            <div key={stat.label}>
              <div className="text-3xl font-bold text-indigo-600">{stat.number}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
