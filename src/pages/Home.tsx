import { Link } from "react-router-dom";
import { Play, Video, MessageSquare, Shield, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16">
      <div className="flex flex-col md:flex-row md:items-end gap-8">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm text-white animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center gap-1.5">
              <Shield size={16} className="sm:w-5 sm:h-5" />
              <span className="font-medium">99.9% Uptime</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={16} className="sm:w-5 sm:h-5" />
              <span>10K+ Companies</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap size={16} className="sm:w-5 sm:h-5" />
              <span>168 Products</span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white tracking-[-0.04em] mb-4 md:mb-6 animate-blur-fade-up" style={{ animationDelay: "400ms" }}>
            Connect. Collaborate.<br />Communicate.
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-12 max-w-2xl animate-blur-fade-up" style={{ animationDelay: "500ms" }}>
            One unified platform for instant messaging, video conferencing, and file sharing — built for the modern enterprise.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link to="/meetings" className="flex items-center gap-2 bg-white text-black rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 hover:bg-gray-200 transition-colors animate-blur-fade-up" style={{ animationDelay: "600ms" }}>
              <Play size={18} fill="black" />
              <span>Join Meeting</span>
            </Link>
            <Link to="/getstarted" className="flex items-center gap-2 liquid-glass text-white rounded-full font-medium px-6 sm:px-8 py-2.5 sm:py-3 animate-blur-fade-up" style={{ animationDelay: "700ms" }}>
              <Video size={18} />
              <span>Start Free Trial</span>
            </Link>
          </div>
        </div>

        <div className="flex md:w-auto gap-3 md:justify-end">
          <Link to="/meetings" className="flex items-center gap-2 liquid-glass text-white rounded-full px-4 sm:px-6 py-2.5 sm:py-3 animate-blur-fade-up" style={{ animationDelay: "800ms" }}>
            <Video size={16} />
            <span className="hidden sm:inline text-sm">Video</span>
          </Link>
          <Link to="/meetings" className="flex items-center gap-2 liquid-glass text-white rounded-full px-4 sm:px-6 py-2.5 sm:py-3 animate-blur-fade-up" style={{ animationDelay: "900ms" }}>
            <MessageSquare size={16} />
            <span className="hidden sm:inline text-sm">Chat</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
