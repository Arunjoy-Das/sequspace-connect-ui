import { Link } from "react-router-dom";
import { Mail, Lock, User, Eye, EyeOff, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function GetStarted() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <div className="liquid-glass rounded-3xl p-6 sm:p-8">
          <h2 className="text-white text-2xl sm:text-3xl font-semibold text-center mb-2">Get started free</h2>
          <p className="text-gray-400 text-center text-sm mb-8">Create your SequConnect account in seconds</p>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
            <div>
              <label className="text-white text-sm font-medium mb-1.5 block">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="John Doe" className="w-full text-sm text-white pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition" />
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-1.5 block">Work Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" placeholder="you@company.com" className="w-full text-sm text-white pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition" />
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPassword ? "text" : "password"} placeholder="Min 8 characters" className="w-full text-sm text-white pl-10 pr-10 py-3 rounded-xl bg-white/5 border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors mt-2">
              Create Account
            </button>
          </form>

          <ul className="flex flex-col gap-2 mt-6">
            {["14-day free trial", "No credit card required", "Cancel anytime"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle size={16} className="text-teal-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="text-gray-500 text-xs">OR</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>

          <button className="w-full liquid-glass text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Sign up with Google
          </button>

          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <Link to="/signin" className="text-teal-400 hover:text-teal-300 font-medium transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
