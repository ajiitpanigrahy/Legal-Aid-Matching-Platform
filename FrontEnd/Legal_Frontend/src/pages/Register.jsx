import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaUser, FaBalanceScale, FaBuilding, FaEnvelope, FaLock, 
  FaEye, FaEyeSlash, FaCheckCircle 
} from "react-icons/fa";

const Register = () => {
  const [role, setRole] = useState("CITIZEN");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Unified Form State
  const [formData, setFormData] = useState({
    email: "", password: "", confirmPassword: "",
    fullName: "", dob: "", gender: "", primaryPhone: "", aadhaarNumber: "", residentialAddress: "", city: "", state: "", pinCode: "",
    barCouncilNumber: "", firstName: "", lastName: "", phoneNumber: "", qualification: "", specialization: "", yearsOfExperience: "", officeAddress: "", practicingCity: "", consultationFee: "",
    registrationNumber: "", name: "", ngoType: "", panNumber: "", mission: "", establishmentDate: "", address: "", website: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Password Strength Logic
  const calculateStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength += 1;
    if (/[A-Z]/.test(pwd)) strength += 1;
    if (/[a-z]/.test(pwd)) strength += 1;
    if (/[0-9]/.test(pwd)) strength += 1;
    if (/[@$!%*?&]/.test(pwd)) strength += 1;

    if (pwd.length === 0) return { label: "", color: "bg-gray-200", width: "0%" };
    if (strength <= 2) return { label: "Weak", color: "bg-red-500", text: "text-red-500", width: "25%" };
    if (strength === 3 || strength === 4) return { label: "Medium", color: "bg-yellow-500", text: "text-yellow-500", width: "50%" };
    if (strength === 5 && pwd.length >= 8) return { label: "Strong", color: "bg-blue-500", text: "text-blue-500", width: "75%" };
    return { label: "Very Strong", color: "bg-green-500", text: "text-green-500", width: "100%" };
  };

  const pwdStrength = calculateStrength(formData.password);

  const handleConfirmPasswordFocus = () => setShowPassword(false);
  const handleReset = () => setFormData(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: "" }), {}));
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registering as", role, "with data:", formData);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50 font-sans w-full overflow-x-hidden">
      
      {/* LEFT SIDE - PREMIUM ABSTRACT BG (No Image) */}
      <div className="hidden lg:flex lg:w-5/12 lg:fixed lg:h-screen relative bg-slate-900 items-center justify-center overflow-hidden">
        
        {/* Modern Mesh Gradient & Dot Pattern instead of an image */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          {/* Glowing orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/30 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px]"></div>
          <div className="absolute top-[40%] left-[50%] w-[30%] h-[30%] bg-cyan-500/10 rounded-full blur-[80px]"></div>
          
          {/* Subtle Dot Grid Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNykiLz48L3N2Zz4=')] opacity-50"></div>
        </div>

        <div className="relative z-10 text-center px-12 transform transition-transform duration-700 hover:scale-105">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 shadow-2xl">
            <FaBalanceScale className="text-5xl text-blue-400" />
          </div>
          <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Join <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">JusticeBridge</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-sm mx-auto leading-relaxed font-light">
            Create an account to access legal aid, offer your professional services, or register your NGO.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - SCROLLABLE FORM */}
      <div className="w-full lg:w-7/12 ml-0 lg:ml-[41.666667%] min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-10 lg:p-12">
        
        <div className="w-full max-w-lg md:max-w-2xl lg:max-w-3xl bg-white p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 mx-auto">
          
          <div className="flex lg:hidden items-center justify-center gap-2 mb-6 sm:mb-8">
            <FaBalanceScale className="text-3xl text-slate-900" />
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight">JusticeBridge</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 text-center lg:text-left">Create an Account</h2>
          <p className="text-slate-500 mb-6 sm:mb-8 text-center lg:text-left text-sm sm:text-base">Select your profile type and fill in the details.</p>

          <div className="flex bg-slate-100 p-1 rounded-xl mb-6 sm:mb-8">
            <button type="button" onClick={() => setRole("CITIZEN")} className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 text-xs sm:text-sm md:text-base font-bold rounded-lg transition-all duration-300 ${role === "CITIZEN" ? "bg-white text-blue-700 shadow-md" : "text-slate-500 hover:text-slate-700"}`}>
              <FaUser className="text-lg sm:text-base" /> <span className="hidden sm:inline">Citizen</span><span className="sm:hidden">Citizen</span>
            </button>
            <button type="button" onClick={() => setRole("LAWYER")} className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 text-xs sm:text-sm md:text-base font-bold rounded-lg transition-all duration-300 ${role === "LAWYER" ? "bg-white text-blue-700 shadow-md" : "text-slate-500 hover:text-slate-700"}`}>
              <FaBalanceScale className="text-lg sm:text-base" /> <span className="hidden sm:inline">Lawyer</span><span className="sm:hidden">Lawyer</span>
            </button>
            <button type="button" onClick={() => setRole("NGO")} className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 text-xs sm:text-sm md:text-base font-bold rounded-lg transition-all duration-300 ${role === "NGO" ? "bg-white text-blue-700 shadow-md" : "text-slate-500 hover:text-slate-700"}`}>
              <FaBuilding className="text-lg sm:text-base" /> <span className="hidden sm:inline">NGO</span><span className="sm:hidden">NGO</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-4 border-b border-gray-100 pb-6">
              <h3 className="text-lg font-bold text-slate-800">Account Details</h3>
              
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition group-focus-within:text-blue-600"><FaEnvelope className="text-slate-400 group-focus-within:text-blue-600" /></div>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="name@example.com" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Password <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition group-focus-within:text-blue-600"><FaLock className="text-slate-400 group-focus-within:text-blue-600" /></div>
                    <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} onPaste={(e) => e.preventDefault()} onCopy={(e) => e.preventDefault()} placeholder="Min 8 chars, 1 Uppercase..." className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" required />
                    {formData.password.length > 0 && (
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-blue-600" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                      </div>
                    )}
                  </div>
                  {formData.password.length > 0 && (
                    <div className="mt-2 px-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-semibold text-slate-500">Strength:</span>
                        <span className={`text-xs font-bold ${pwdStrength.text}`}>{pwdStrength.label}</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                        <div className={`${pwdStrength.color} h-1.5 rounded-full transition-all duration-500`} style={{ width: pwdStrength.width }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Confirm Password <span className="text-red-500">*</span></label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition group-focus-within:text-blue-600"><FaCheckCircle className="text-slate-400 group-focus-within:text-blue-600" /></div>
                    <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} onFocus={handleConfirmPasswordFocus} onPaste={(e) => e.preventDefault()} onCopy={(e) => e.preventDefault()} placeholder="Re-enter password" className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all" required />
                    {formData.confirmPassword.length > 0 && (
                      <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-blue-600" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                        {showConfirmPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                      </div>
                    )}
                  </div>
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="text-xs text-red-500 mt-1.5 font-semibold px-1">Passwords do not match.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <h3 className="text-lg font-bold text-slate-800 mb-4">{role === "CITIZEN" ? "Personal Info" : role === "LAWYER" ? "Professional Details" : "Organization Details"}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {role === "CITIZEN" && (
                  <>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name *" className="input-field" required />
                    <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="input-field" />
                    <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                      <option value="">Select Gender</option><option value="MALE">Male</option><option value="FEMALE">Female</option><option value="OTHER">Other</option>
                    </select>
                    <input type="text" name="primaryPhone" value={formData.primaryPhone} onChange={handleChange} placeholder="Phone Number" className="input-field" />
                    <input type="text" name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleChange} placeholder="Aadhaar Number" className="input-field" />
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City *" className="input-field" required />
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State *" className="input-field" required />
                    <input type="text" name="pinCode" value={formData.pinCode} onChange={handleChange} placeholder="Pincode" className="input-field" />
                    <textarea name="residentialAddress" value={formData.residentialAddress} onChange={handleChange} placeholder="Residential Address" className="input-field sm:col-span-2" rows="2"></textarea>
                  </>
                )}

                {role === "LAWYER" && (
                  <>
                    <input type="text" name="barCouncilNumber" value={formData.barCouncilNumber} onChange={handleChange} placeholder="Bar Council Number *" className="input-field" required />
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name *" className="input-field" required />
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="input-field" />
                    <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone Number" className="input-field" />
                    <select name="specialization" value={formData.specialization} onChange={handleChange} className="input-field" required>
                      <option value="">Select Specialization *</option><option value="CRIMINAL">Criminal Law</option><option value="CIVIL">Civil Law</option><option value="FAMILY">Family Law</option><option value="CORPORATE">Corporate Law</option>
                    </select>
                    <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} placeholder="Qualification (e.g., LLB) *" className="input-field" required />
                    <input type="number" name="yearsOfExperience" value={formData.yearsOfExperience} onChange={handleChange} placeholder="Years of Experience" className="input-field" />
                    <input type="number" name="consultationFee" value={formData.consultationFee} onChange={handleChange} placeholder="Consultation Fee (₹)" className="input-field" />
                    <input type="text" name="practicingCity" value={formData.practicingCity} onChange={handleChange} placeholder="Practicing City *" className="input-field" required />
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" className="input-field" />
                    <textarea name="officeAddress" value={formData.officeAddress} onChange={handleChange} placeholder="Office Address" className="input-field sm:col-span-2" rows="2"></textarea>
                  </>
                )}

                {role === "NGO" && (
                  <>
                    <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} placeholder="Registration Number *" className="input-field" required />
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="NGO Name *" className="input-field" required />
                    <select name="ngoType" value={formData.ngoType} onChange={handleChange} className="input-field" required>
                      <option value="">Select NGO Type *</option><option value="TRUST">Trust</option><option value="SOCIETY">Society</option><option value="SECTION_8">Section 8</option>
                    </select>
                    <input type="text" name="panNumber" value={formData.panNumber} onChange={handleChange} placeholder="PAN Number" className="input-field" />
                    <input type="date" name="establishmentDate" value={formData.establishmentDate} onChange={handleChange} className="input-field" />
                    <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className="input-field" />
                    <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="State" className="input-field" />
                    <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="Website URL" className="input-field" />
                    <textarea name="mission" value={formData.mission} onChange={handleChange} placeholder="Mission Statement" className="input-field sm:col-span-2" rows="2"></textarea>
                    <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Full Address" className="input-field sm:col-span-2" rows="2"></textarea>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-gray-100">
              <button type="submit" className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-1 active:scale-95">
                Sign Up
              </button>
              <button type="button" onClick={handleReset} className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 rounded-xl border border-slate-200 transition transform hover:-translate-y-1 active:scale-95">
                Clear
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-slate-600">
              Already have an account? <Link to="/login" className="font-bold text-blue-600 hover:text-blue-800 transition">Sign in</Link>
            </p>
            <Link to="/" className="text-sm text-slate-400 hover:text-slate-600 transition font-medium">
              &larr; Back to Home
            </Link>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .input-field {
          width: 100%; box-sizing: border-box; padding: 0.625rem 1rem; background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 0.75rem; color: #0f172a; outline: none; transition: all 0.2s;
        }
        .input-field:focus {
          background-color: #ffffff; border-color: #3b82f6; box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
        }
      `}} />
    </div>
  );
};

export default Register;