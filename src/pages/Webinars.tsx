import { Link } from "react-router-dom";
import { Calendar, Clock, Users, Video, Bell } from "lucide-react";

const WEBINARS = [
  { title: "Building Scalable Teams", date: "Jan 15, 2025", time: "2:00 PM EST", attendees: "342", speaker: "David Park", status: "live" },
  { title: "Future of Remote Work", date: "Jan 22, 2025", time: "11:00 AM EST", attendees: "1.2K", speaker: "Lisa Chen", status: "upcoming" },
  { title: "AI-Powered Workflows", date: "Jan 28, 2025", time: "3:00 PM EST", attendees: "890", speaker: "James Wilson", status: "upcoming" },
];

export default function Webinars() {
  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 gap-6">
      <div className="animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">Webinars</h1>
        <p className="text-gray-400 mt-2 text-base sm:text-lg">Join expert-led sessions and learn from industry leaders.</p>
      </div>

      {/* Featured Webinar */}
      <div className="liquid-glass rounded-2xl p-6 sm:p-8 animate-blur-fade-up" style={{ animationDelay: "200ms" }}>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <span className="flex items-center gap-1.5 bg-red-500/20 text-red-400 text-xs font-medium px-2.5 py-1 rounded-full w-fit mb-3">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              HAPPENING NOW
            </span>
            <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-2">Building Scalable Teams</h2>
            <p className="text-gray-400 max-w-xl">Learn how top companies build and scale their teams with modern collaboration tools and AI-powered workflows.</p>
            <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
              <span className="flex items-center gap-1.5"><Calendar size={16} /> Jan 15, 2025</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> 2:00 PM EST</span>
              <span className="flex items-center gap-1.5"><Users size={16} /> 342 attending</span>
            </div>
          </div>
          <Link to="/getstarted" className="flex items-center gap-2 bg-white text-black rounded-full font-medium px-6 py-3 hover:bg-gray-200 transition-colors">
            <Video size={18} />
            <span>Join Now</span>
          </Link>
        </div>
      </div>

      {/* Upcoming Webinars */}
      <h3 className="text-white text-lg font-medium animate-blur-fade-up" style={{ animationDelay: "300ms" }}>Upcoming Webinars</h3>
      <div className="flex flex-col gap-3 animate-blur-fade-up" style={{ animationDelay: "350ms" }}>
        {WEBINARS.filter(w => w.status === "upcoming").map((webinar) => (
          <div key={webinar.title} className="liquid-glass rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4 group cursor-pointer hover:bg-white/5 transition-colors">
            <div>
              <h4 className="text-white font-medium group-hover:text-teal-400 transition-colors">{webinar.title}</h4>
              <p className="text-gray-400 text-sm mt-1">by {webinar.speaker}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Calendar size={12} /> {webinar.date}</span>
                <span className="flex items-center gap-1"><Clock size={12} /> {webinar.time}</span>
                <span className="flex items-center gap-1"><Users size={12} /> {webinar.attendees}</span>
              </div>
            </div>
            <button className="flex items-center gap-2 liquid-glass text-white text-sm px-4 py-2 rounded-full">
              <Bell size={14} />
              <span>Remind Me</span>
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-center pb-8">
        <Link to="/getstarted" className="liquid-glass text-white rounded-full font-medium px-8 py-3 hover:bg-white/10 transition-colors">
          Host a Webinar
        </Link>
      </div>
    </div>
  );
}
