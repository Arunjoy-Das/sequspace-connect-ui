import { Link } from "react-router-dom";
import { Video, Mic, MicOff, Monitor, Phone, MessageSquare, Users, Settings, Hand } from "lucide-react";
import { useState } from "react";

const PARTICIPANTS = [
  { name: "You", initials: "YO", color: "bg-blue-600", speaking: false },
  { name: "Sarah Johnson", initials: "SJ", color: "bg-teal-600", speaking: true },
  { name: "Michael Chen", initials: "MC", color: "bg-amber-600", speaking: false },
  { name: "Emily Rodriguez", initials: "ER", color: "bg-purple-600", speaking: false },
];

export default function Meetings() {
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 gap-4">
      {/* Meeting Header */}
      <div className="flex items-center justify-between animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <div>
          <h1 className="text-white text-xl sm:text-2xl font-semibold">Team Standup</h1>
          <p className="text-gray-400 text-sm">4 participants · 12:34</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-red-500/20 text-red-400 text-xs font-medium px-3 py-1 rounded-full">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            LIVE
          </span>
        </div>
      </div>

      {/* Screenshot Image */}
      <div className="animate-blur-fade-up" style={{ animationDelay: "150ms" }}>
        <img
          src="/AVA.png.jpeg"
          alt="Meeting Screenshot"
          className="w-full rounded-2xl object-cover max-h-[50vh] border border-gray-800"
        />
      </div>

      {/* Video Grid */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 animate-blur-fade-up" style={{ animationDelay: "200ms" }}>
        {PARTICIPANTS.map((p) => (
          <div key={p.name} className={`relative rounded-2xl overflow-hidden bg-gray-900/80 backdrop-blur-sm border transition-all duration-300 ${p.speaking ? "border-teal-500/50 shadow-lg shadow-teal-500/10" : "border-gray-800"}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${p.color} flex items-center justify-center text-white text-xl sm:text-2xl font-semibold`}>
                {p.initials}
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
              <div className="flex items-center justify-between">
                <span className="text-white text-sm font-medium">{p.name}</span>
                {p.speaking && (
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-0.5 bg-teal-400 rounded-full animate-pulse" style={{ height: `${8 + i * 4}px`, animationDelay: `${i * 100}ms` }} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 py-4 animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
        <button onClick={() => setMuted(!muted)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${muted ? "bg-red-500 text-white" : "liquid-glass text-white"}`}>
          {muted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <button onClick={() => setVideoOff(!videoOff)} className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${videoOff ? "bg-red-500 text-white" : "liquid-glass text-white"}`}>
          <Video size={20} className={videoOff ? "line-through" : ""} />
        </button>
        <button className="w-12 h-12 rounded-full liquid-glass text-white flex items-center justify-center">
          <Monitor size={20} />
        </button>
        <button className="w-12 h-12 rounded-full liquid-glass text-white flex items-center justify-center">
          <Hand size={20} />
        </button>
        <button className="w-12 h-12 rounded-full liquid-glass text-white flex items-center justify-center">
          <MessageSquare size={20} />
        </button>
        <button className="w-12 h-12 rounded-full liquid-glass text-white flex items-center justify-center">
          <Users size={20} />
        </button>
        <button className="w-12 h-12 rounded-full liquid-glass text-white flex items-center justify-center">
          <Settings size={20} />
        </button>
        <Link to="/" className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors">
          <Phone size={20} className="rotate-[135deg]" />
        </Link>
      </div>
    </div>
  );
}
