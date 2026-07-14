import { Link } from "react-router-dom";
import { Play, Users, Eye, Radio, TrendingUp } from "lucide-react";

const STREAMS = [
  { title: "Tech Talk: AI in 2025", viewers: "2.4K", status: "live", host: "Sarah J." },
  { title: "Product Launch Event", viewers: "8.1K", status: "live", host: "Michael C." },
  { title: "Design Workshop", viewers: "1.2K", status: "upcoming", host: "Emily R." },
  { title: "Startup Founders Panel", viewers: "5.6K", status: "live", host: "Alex K." },
];

export default function Streaming() {
  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 gap-6">
      <div className="animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">Live Streaming</h1>
        <p className="text-gray-400 mt-2 text-base sm:text-lg">Watch live events, workshops, and sessions from creators worldwide.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-blur-fade-up" style={{ animationDelay: "200ms" }}>
        {[
          { icon: Radio, label: "Live Now", value: "12" },
          { icon: Users, label: "Watching", value: "17.3K" },
          { icon: Eye, label: "Total Views", value: "1.2M" },
          { icon: TrendingUp, label: "This Week", value: "+24%" },
        ].map((stat) => (
          <div key={stat.label} className="liquid-glass rounded-2xl p-4">
            <stat.icon size={20} className="text-white/60 mb-2" />
            <p className="text-white text-xl font-semibold">{stat.value}</p>
            <p className="text-gray-400 text-xs">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Streams Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
        {STREAMS.map((stream) => (
          <div key={stream.title} className="liquid-glass rounded-2xl overflow-hidden group cursor-pointer">
            <div className="relative h-40 sm:h-48 bg-gray-900/60 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <Play size={28} fill="white" className="text-white ml-1" />
              </div>
              {stream.status === "live" && (
                <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  LIVE
                </span>
              )}
              {stream.status === "upcoming" && (
                <span className="absolute top-3 left-3 bg-amber-500/20 text-amber-400 text-xs font-medium px-2.5 py-1 rounded-full">
                  UPCOMING
                </span>
              )}
            </div>
            <div className="p-4">
              <h3 className="text-white font-medium">{stream.title}</h3>
              <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                <span>{stream.host}</span>
                <span className="flex items-center gap-1"><Eye size={14} /> {stream.viewers}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pb-8">
        <Link to="/getstarted" className="liquid-glass text-white rounded-full font-medium px-8 py-3 hover:bg-white/10 transition-colors">
          Start Streaming
        </Link>
      </div>
    </div>
  );
}
