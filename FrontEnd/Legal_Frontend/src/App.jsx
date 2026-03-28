import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  FaBalanceScale,
  FaUserShield,
  FaHandsHelping,
  FaArrowRight,
  FaSearch,
  FaCommentDots,
  FaCheckCircle,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import heroImage from "./assets/hero_section_bg.png";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";

// --- 1. NAVBAR ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm fixed w-full z-50 top-0 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer transform transition hover:scale-105">
            <FaBalanceScale className="text-3xl text-slate-900" />
            <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Justice<span className="text-blue-900">Bridge</span>
            </span>
          </div>

          <div className="hidden lg:flex space-x-8">
            <a
              href="#about"
              className="text-slate-600 hover:text-slate-900 font-bold transition"
            >
              About Us
            </a>
            <a
              href="#why-us"
              className="text-slate-600 hover:text-slate-900 font-bold transition"
            >
              Why Us
            </a>
            <a
              href="#how-it-works"
              className="text-slate-600 hover:text-slate-900 font-bold transition"
            >
              How it Works
            </a>
          </div>

          <div className="hidden lg:flex gap-4 items-center">
            <Link to="/login">
              <button className="text-slate-800 font-bold hover:text-black transition px-4 py-2">
                Sign In
              </button>
            </Link>
            <Link to="/register">
              <button className="bg-slate-900 hover:bg-black text-white px-6 py-2.5 rounded-full font-bold shadow-lg transition transform hover:-translate-y-0.5 border border-slate-700">
                Sign Up Free
              </button>
            </Link>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-900 focus:outline-none p-2"
            >
              {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Fully Constrained) */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 top-20 flex flex-col px-6 pt-4 pb-8 space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="text-slate-700 font-bold hover:text-slate-900 block py-2 text-lg"
          >
            About Us
          </a>
          <a
            href="#why-us"
            onClick={() => setIsOpen(false)}
            className="text-slate-700 font-bold hover:text-slate-900 block py-2 text-lg"
          >
            Why Us
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsOpen(false)}
            className="text-slate-700 font-bold hover:text-slate-900 block py-2 text-lg"
          >
            How it Works
          </a>

          <div className="flex flex-col gap-4 pt-6 border-t border-gray-100 mt-2">
            <Link to="/login" onClick={() => setIsOpen(false)}>
              <button className="w-full text-slate-900 font-bold bg-gray-100 hover:bg-gray-200 py-3.5 rounded-xl transition text-lg">
                Sign In
              </button>
            </Link>
            <Link to="/register" onClick={() => setIsOpen(false)}>
              <button className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3.5 rounded-xl shadow-md transition text-lg">
                Sign Up Free
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- 2. HERO SECTION ---
const Hero = () => (
  <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 w-full">
    <div className="absolute inset-0 bg-slate-900 z-0">
      <img
        src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000"
        alt="Justice Background"
        className="w-full h-full object-cover opacity-30 mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-slate-900/60"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="inline-block mb-6 px-4 py-2 rounded-full bg-blue-900/50 border border-blue-400/20 backdrop-blur-md shadow-xl mx-auto">
        <span className="text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 tracking-wide">
          <FaCheckCircle className="text-blue-300" /> Government Recognized
          Platform
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight px-2">
        Expert Legal Aid, <br className="hidden sm:block" />
        <span className="text-white">Now Within Reach.</span>
      </h1>
      <p className="mt-4 text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed px-2">
        Bridging the gap between citizens and justice. Find verified lawyers,
        seek free NGO support, and get the legal representation you deserve.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-2xl mx-auto">
        <Link to="/register" className="w-full sm:w-auto flex-1">
          <button className="w-full bg-blue-900/80 hover:bg-blue-900 border border-blue-400/30 backdrop-blur-md text-white font-bold py-4 px-6 sm:px-8 rounded-full shadow-xl flex items-center justify-center gap-2 transition transform hover:-translate-y-1 text-base sm:text-lg">
            Find a Lawyer <FaArrowRight />
          </button>
        </Link>
        <Link to="/register" className="w-full sm:w-auto flex-1">
          <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white font-bold py-4 px-6 sm:px-8 rounded-full shadow-xl transition transform hover:-translate-y-1 text-base sm:text-lg">
            Join as Professional
          </button>
        </Link>
      </div>
    </div>
  </div>
);

// --- 3. STATS SECTION (Fixed Mobile Overflow) ---
const Stats = () => (
  <div className="relative z-20 -mt-8 px-4 max-w-5xl mx-auto w-full">
    <div className="bg-blue-900 py-10 md:py-12 rounded-2xl shadow-2xl w-full border border-blue-800">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4 text-center md:divide-x divide-blue-700">
        <div>
          <h4 className="text-3xl md:text-4xl font-bold text-white">10k+</h4>
          <p className="text-blue-200 mt-1 md:mt-2 font-medium text-sm md:text-base">
            Citizens Helped
          </p>
        </div>
        <div>
          <h4 className="text-3xl md:text-4xl font-bold text-white">500+</h4>
          <p className="text-blue-200 mt-1 md:mt-2 font-medium text-sm md:text-base">
            Verified Lawyers
          </p>
        </div>
        <div>
          <h4 className="text-3xl md:text-4xl font-bold text-white">120+</h4>
          <p className="text-blue-200 mt-1 md:mt-2 font-medium text-sm md:text-base">
            Partner NGOs
          </p>
        </div>
        <div>
          <h4 className="text-3xl md:text-4xl font-bold text-white">24/7</h4>
          <p className="text-blue-200 mt-1 md:mt-2 font-medium text-sm md:text-base">
            Support Available
          </p>
        </div>
      </div>
    </div>
  </div>
);

// --- 4. ABOUT US SECTION ---
const AboutUs = () => (
  <div id="about" className="py-20 lg:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="w-full lg:w-1/2">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-50">
            <img
              src={heroImage}
              alt="Lawyers discussing"
              className="w-full h-[300px] sm:h-[400px] object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-slate-900/95 backdrop-blur-sm text-white p-6 w-full sm:w-3/4 rounded-tr-none sm:rounded-tr-3xl">
              <h4 className="text-xl sm:text-2xl font-bold mb-2">
                Our Mission
              </h4>
              <p className="text-slate-300 text-sm">
                To democratize the legal system by making high-quality legal
                advice affordable and accessible to every citizen.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
            We Build Bridges to Justice.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-6 leading-relaxed">
            The legal system can be intimidating, expensive, and complex.
            JusticeBridge was founded with a single goal: to simplify this
            process. We believe that money or location should never be a barrier
            to justice.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start sm:items-center gap-3 text-slate-800 font-bold">
              <FaCheckCircle className="text-slate-900 text-xl flex-shrink-0 mt-1 sm:mt-0" />{" "}
              Transparency in pricing & reviews.
            </li>
            <li className="flex items-start sm:items-center gap-3 text-slate-800 font-bold">
              <FaCheckCircle className="text-slate-900 text-xl flex-shrink-0 mt-1 sm:mt-0" />{" "}
              100% Verified Bar Council Lawyers.
            </li>
            <li className="flex items-start sm:items-center gap-3 text-slate-800 font-bold">
              <FaCheckCircle className="text-slate-900 text-xl flex-shrink-0 mt-1 sm:mt-0" />{" "}
              Free connections to authorized NGOs.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// --- 5. WHY CHOOSE US SECTION ---
const WhyUs = () => (
  <div id="why-us" className="py-20 lg:py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Why Choose JusticeBridge?
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600 px-4">
          We bring transparency, trust, and speed to the legal system.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {[
          {
            icon: <FaUserShield />,
            title: "100% Verified Experts",
            desc: "Every lawyer and NGO undergoes a strict background and Bar Council verification.",
          },
          {
            icon: <FaBalanceScale />,
            title: "Secure & Confidential",
            desc: "Your case details are protected with bank-grade encryption and privacy policies.",
          },
          {
            icon: <FaHandsHelping />,
            title: "Pro-Bono Support",
            desc: "Seamlessly connect marginalized citizens with NGOs offering free legal aid.",
          },
          {
            icon: <FaCheckCircle />,
            title: "Smart Matching",
            desc: "Find the perfect legal representative instantly based on city, case type, and budget.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition transform hover:-translate-y-2"
          >
            <div className="text-4xl text-blue-900 mb-6">{item.icon}</div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
              {item.title}
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- 6. HOW IT WORKS ---
const HowItWorks = () => (
  <div id="how-it-works" className="py-20 lg:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          How JusticeBridge Works
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-600">
          Three simple steps to resolve your legal matters.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
        {[
          {
            icon: <FaUserShield />,
            title: "1. Create an Account",
            desc: "Register securely as a citizen providing basic details about your location and needs.",
          },
          {
            icon: <FaSearch />,
            title: "2. Find the Right Match",
            desc: "Filter through our verified directory of lawyers and NGOs based on expertise.",
          },
          {
            icon: <FaCommentDots />,
            title: "3. Connect & Consult",
            desc: "Book a consultation directly through our platform and get the advice you need.",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="text-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-gray-100 hover:border-blue-200 transition"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-slate-900 rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <div className="text-3xl sm:text-4xl text-white">{item.icon}</div>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              {item.title}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// --- 7. MEGA FOOTER ---
const Footer = () => (
  <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-800 w-full overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center sm:text-left">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
            <FaBalanceScale className="text-3xl text-white" />
            <span className="text-2xl font-extrabold text-white tracking-tight">
              JusticeBridge
            </span>
          </div>
          <p className="text-slate-400 mb-6 text-sm">
            Democratizing legal access. Connecting those who need help with
            those who can provide it.
          </p>
          <div className="flex space-x-4 justify-center sm:justify-start">
            <a href="#" className="text-white hover:text-slate-400 transition">
              <FaFacebook size={24} />
            </a>
            <a href="#" className="text-white hover:text-slate-400 transition">
              <FaTwitter size={24} />
            </a>
            <a href="#" className="text-white hover:text-slate-400 transition">
              <FaLinkedin size={24} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4 text-lg">Platform</h3>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Find a Lawyer
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Browse NGOs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Legal Resources
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4 text-lg">Legal & Support</h3>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Help Center
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4 text-lg">Stay Updated</h3>
          <p className="text-slate-400 mb-4 text-sm">
            Get the latest legal news and updates.
          </p>
          <div className="flex flex-col gap-2 max-w-xs mx-auto sm:mx-0">
            <input
              type="email"
              placeholder="Your email"
              className="bg-slate-800 text-white px-4 py-3 rounded-lg w-full focus:outline-none focus:ring-1 focus:ring-white border border-slate-700"
            />
            <button className="bg-white hover:bg-gray-200 px-6 py-3 rounded-lg text-slate-900 font-bold transition flex items-center justify-center w-full">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
        <p>© 2026 JusticeBridge platform. Developed with passion.</p>
      </div>
    </div>
  </footer>
);

// --- MAIN WRAPPER (Fixed Horizontal Overflow) ---
const LandingPage = () => (
  // overflow-x-hidden aur w-full ne saari width problems theek kar di hain
  <div className="font-sans antialiased text-slate-900 bg-white selection:bg-slate-200 overflow-x-hidden w-full min-h-screen">
    <Navbar />
    <Hero />
    <Stats />
    <AboutUs />
    <WhyUs />
    <HowItWorks />
    <Footer />
  </div>
);

const RegisterPage = () => (
  <h2 className="text-center mt-32 text-3xl font-bold text-slate-900">
    Sign Up Page
  </h2>
);

// --- APP ROUTER ---
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Protected Routes (Nested Routing) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          {/* Aage chal kar hum yahan verification aur logs add karenge */}
          {/* <Route path="verification" element={<Verification />} /> */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
