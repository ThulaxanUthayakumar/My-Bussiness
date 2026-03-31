// Features.jsx - Shows your product's key features
// React Tip: Data stored in arrays/objects makes it easy to add/change content

// This is the data for each feature card
// To add a new feature, just add a new object to this array!
const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description: "Our platform is optimized for speed so your customers never have to wait.",
  },
  {
    icon: "🔒",
    title: "Secure by Default",
    description: "Enterprise-grade security built in from the ground up. Your data is safe.",
  },
  {
    icon: "📊",
    title: "Smart Analytics",
    description: "Get real-time insights and make data-driven decisions with ease.",
  },
  {
    icon: "🎨",
    title: "Beautiful Design",
    description: "Stunning interfaces that delight your users and keep them coming back.",
  },
  {
    icon: "🌐",
    title: "Global CDN",
    description: "Deliver content to users worldwide with our distributed network.",
  },
  {
    icon: "💬",
    title: "24/7 Support",
    description: "Our team is always here to help you succeed. Reach us anytime.",
  },
];

// FeatureCard is a small component used inside Features
// React Tip: You can create components inside a file and use them locally
function FeatureCard({ icon, title, description }) {
  // React Tip: { icon, title, description } are called "props" - data passed into a component
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Everything You Need
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Powerful features to help your business grow faster and smarter.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            // React Tip: We pass data from the array into each FeatureCard as props
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
