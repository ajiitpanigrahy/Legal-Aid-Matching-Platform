import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaEnvelope, FaLock, FaEye, FaEyeSlash, 
  FaGoogle, FaGithub, FaBalanceScale 
} from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleReset = () => {
    setEmail("");
    setPassword("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Logging in with:", email, password);
  };

  return (
    // 'h-screen' aur 'overflow-hidden' se page scroll nahi hoga (Fixed to 1 screen)
    <div className="h-screen w-full flex flex-col lg:flex-row bg-slate-50 font-sans overflow-hidden">
      
      {/* LEFT SIDE - IMAGE (Hidden on mobile/tablet) */}
      <div className="hidden lg:flex w-1/2 h-full relative bg-slate-900 items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=1200" 
            alt="Justice Scale" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-10 transform transition duration-700 hover:scale-105">
          <FaBalanceScale className="text-7xl text-blue-500 mx-auto mb-6 drop-shadow-2xl" />
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
            JusticeBridge
          </h1>
          <p className="text-lg text-gray-300 max-w-md mx-auto leading-relaxed">
            Welcome back! Log in to access your dashboard, connect with clients, or find the legal help you need.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - FORM (Always Centered) */}
      {/* 'h-full', 'items-center', 'justify-center' forms ko center mein lock rakhenge */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-slate-50 to-slate-200 lg:bg-none">
        
        {/* Card Container with smooth hover shadow effect */}
        <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-100 transform transition-all duration-500 hover:shadow-blue-900/10">
          
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-4">
            <FaBalanceScale className="text-3xl text-slate-900" />
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Justice<span className="text-blue-700">Bridge</span>
            </span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 mb-1 text-center lg:text-left">Sign In</h2>
          <p className="text-slate-500 mb-6 text-center lg:text-left text-sm">Please enter your details to continue.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition group-focus-within:text-blue-600">
                  <FaEnvelope className="text-slate-400 group-focus-within:text-blue-600" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com" 
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-slate-900"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition group-focus-within:text-blue-600">
                  <FaLock className="text-slate-400 group-focus-within:text-blue-600" />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full pl-10 pr-12 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-slate-900"
                  required
                />
                <div 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-blue-600 transition"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </div>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between mt-1">
              <div className="flex items-center">
                <input type="checkbox" id="remember" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer" />
                <label htmlFor="remember" className="ml-2 block text-xs sm:text-sm text-slate-600 cursor-pointer">Remember me</label>
              </div>
              <a href="#" className="text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-800 transition">
                Forgot Password?
              </a>
            </div>

            {/* Equal Sized Buttons (Grid layout) */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button 
                type="submit" 
                className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3 rounded-xl shadow-lg transition transform hover:-translate-y-1 active:scale-95"
              >
                Sign In
              </button>
              <button 
                type="button" 
                onClick={handleReset}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl border border-slate-200 transition transform hover:-translate-y-1 active:scale-95"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="mt-6 flex items-center justify-center">
            <div className="w-full border-t border-gray-200"></div>
            {/* <span className="px-3 text-xs text-slate-400 bg-white">Or login with</span> */}
            <div className="w-full border-t border-gray-200"></div>
          </div>

          {/* Social Auth (Equal Sizes) */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-2.5 rounded-xl transition shadow-sm transform hover:-translate-y-0.5">
              <FaGoogle className="text-red-500" size={16} /> <span className="text-sm">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 w-full bg-slate-900 border border-slate-900 hover:bg-black text-white font-bold py-2.5 rounded-xl transition shadow-sm transform hover:-translate-y-0.5">
              <FaGithub size={16} /> <span className="text-sm">GitHub</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-blue-600 hover:text-blue-800 transition">
              Sign up now
            </Link>
          </p>
          
          <div className="mt-3 text-center">
             <Link to="/" className="text-xs text-slate-400 hover:text-slate-600 transition">
              &larr; Back to Home
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;