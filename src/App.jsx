// App.jsx - The ROOT component. This is where everything comes together!
// React Tip: Every React app has one root component (usually App).
// It imports and combines all the smaller components.

import "./index.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    // React Tip: A component can only return ONE parent element.
    // We use <> ... </> (called a Fragment) to wrap multiple elements without adding extra HTML.
    <>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
