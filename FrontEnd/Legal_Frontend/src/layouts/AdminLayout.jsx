import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
  FaHome, FaUsers, FaCheckCircle, FaBriefcase, FaChartBar, 
  FaFileAlt, FaCog, FaBars, FaTimes, FaBalanceScale, FaUserCircle, FaSignOutAlt 
} from "react-icons/fa";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false); // Naya state popup ke liye
  const location = useLocation();
  const navigate = useNavigate(); // Logout ke baad redirect ke liye

  const navLinks = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaHome /> },
    { name: "Users", path: "/admin/users", icon: <FaUsers /> },
    { name: "Verification", path: "/admin/verification", icon: <FaCheckCircle /> },
    { name: "Cases", path: "/admin/cases", icon: <FaBriefcase /> },
    { name: "Analytics", path: "/admin/analytics", icon: <FaChartBar /> },
    { name: "System Logs", path: "/admin/logs", icon: <FaFileAlt /> },
    { name: "Settings", path: "/admin/settings", icon: <FaCog /> },
  ];

  // Logout Logic
  const handleLogout = () => {
    console.log("Admin logged out");
    // Yahan backend ka token delete karne ka code aayega aage chal ke
    navigate("/login"); 
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      
      {/* MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* SIDEBAR - TERA ORIGINAL DARK THEME WAPAS AAGAYA */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-800 border-r border-slate-700/50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto flex flex-col shadow-2xl ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        
        {/* Sidebar Header (Logo) */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-slate-700/50">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400 border border-blue-500/30">
              <FaBalanceScale size={20} />
            </div>
            <span className="text-xl font-extrabold text-white tracking-tight">JusticeBridge</span>
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white transition" onClick={() => setIsSidebarOpen(false)}>
            <FaTimes size={20} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5 scrollbar-hide">
          {navLinks.map((link) => {
            const isActive = location.pathname.includes(link.path);
            return (
              <Link 
                key={link.name} 
                to={link.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${
                  isActive 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 border border-blue-500" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className={`text-lg ${isActive ? "text-white" : "text-slate-500"}`}>{link.icon}</span>
                {link.name}
              </Link>
            );
          })}
        </div>
      </aside>

      {/* MAIN CONTENT WRAPPER */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* TOP NAVBAR */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-30 shadow-sm">
          <div className="flex items-center">
            <button className="lg:hidden text-slate-600 p-2 -ml-2 hover:bg-slate-100 rounded-lg transition" onClick={() => setIsSidebarOpen(true)}>
              <FaBars size={24} />
            </button>
            <h1 className="text-2xl font-bold text-slate-900 ml-2 lg:ml-0 hidden sm:block tracking-tight">
              {navLinks.find(link => location.pathname.includes(link.path))?.name || "Admin Panel"}
            </h1>
          </div>
          
          {/* PROFILE SECTION (Clickable with Cursor Fix) */}
          <div className="relative">
            <div 
              className="flex items-center gap-3 cursor-pointer p-2 hover:bg-slate-50 rounded-xl transition-all"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">Super Admin</p>
                <p className="text-xs text-slate-500">admin@justicebridge.com</p>
              </div>
              <FaUserCircle className="text-4xl text-blue-600 drop-shadow-sm" />
            </div>

            {/* PROFILE POP-UP / DROPDOWN */}
            {isProfileOpen && (
              <>
                {/* Background overlay to close popup when clicking outside */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsProfileOpen(false)}
                ></div>
                
                {/* The actual popup box */}
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-5 z-50 transform transition-all origin-top-right animate-fade-in-down">
                  <div className="text-center border-b border-slate-100 pb-5 mb-4">
                    <FaUserCircle className="text-6xl text-blue-100 bg-blue-600 rounded-full mx-auto mb-3 shadow-inner" />
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Super Admin</h3>
                    <p className="text-sm text-slate-500 mb-3">admin@justicebridge.com</p>
                    <span className="inline-block px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-200">
                      System Administrator
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <button className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition">
                      Edit Profile
                    </button>
                    <button className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition">
                      Security Settings
                    </button>
                    
                    {/* LOGOUT BUTTON */}
                    <button 
                      onClick={handleLogout} 
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 mt-2 bg-red-50 hover:bg-red-500 hover:text-white text-red-600 rounded-xl transition-all duration-300 font-bold border border-red-100 hover:border-red-500"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </header>

        {/* DYNAMIC PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;