import { Link } from "react-router-dom";
import { Play, Pause, Headphones, Clock, Users } from "lucide-react";
import { useState } from "react";

const PODCASTS = [
  { title: "The Future of Work", episode: "Ep. 24", duration: "42 min", host: "Sarah Johnson", plays: "12K" },
  { title: "Tech Leaders Speak", episode: "Ep. 18", duration: "38 min", host: "Michael Chen", plays: "8.5K" },
  { title: "Startup Stories", episode: "Ep. 31", duration: "55 min", host: "Emily Rodriguez", plays: "21K" },
  { title: "Design Thinking 101", episode: "Ep. 12", duration: "29 min", host: "Alex Kim", plays: "6.2K" },
  { title: "AI Revolution", episode: "Ep. 7", duration: "47 min", host: "David Park", plays: "15K" },
  { title: "Remote Culture", episode: "Ep. 15", duration: "33 min", host: "Lisa Chen", plays: "9.8K" },
];

export default function Podcasts() {
  const [playing, setPlaying] = useState<number | null>(null);

  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 gap-6">
      <div className="animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">Podcasts</h1>
        <p className="text-gray-400 mt-2 text-base sm:text-lg">Listen to conversations with industry leaders and innovators.</p>
      </div>

      {/* Now Playing */}
      <div className="liquid-glass rounded-2xl p-5 sm:p-6 animate-blur-fade-up" style={{ animationDelay: "200ms" }}>
        <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">Now Playing</p>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center shrink-0">
            <Headphones size={28} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-lg truncate">The Future of Work</h3>
            <p className="text-gray-400 text-sm">Ep. 24 · Sarah Johnson · 42 min</p>
            <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full w-[35%] bg-gradient-to-r from-teal-500 to-blue-500 rounded-full" />
            </div>
          </div>
          <button onClick={() => setPlaying(playing === 0 ? null : 0)} className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition-colors shrink-0">
            {playing === 0 ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
          </button>
        </div>
      </div>

      {/* Episodes */}
      <h3 className="text-white text-lg font-medium animate-blur-fade-up" style={{ animationDelay: "300ms" }}>All Episodes</h3>
      <div className="flex flex-col gap-2 animate-blur-fade-up" style={{ animationDelay: "350ms" }}>
        {PODCASTS.map((podcast, i) => (
          <div key={podcast.title} className="liquid-glass rounded-xl p-4 flex items-center gap-4 group cursor-pointer hover:bg-white/5 transition-colors">
            <button onClick={() => setPlaying(playing === i ? null : i)} className="w-10 h-10 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center text-white shrink-0 transition-colors">
              {playing === i ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium truncate">{podcast.title}</h4>
              <p className="text-gray-400 text-xs mt-0.5">{podcast.episode} · {podcast.host}</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500 shrink-0">
              <span className="hidden sm:flex items-center gap-1"><Clock size={12} /> {podcast.duration}</span>
              <span className="hidden sm:flex items-center gap-1"><Users size={12} /> {podcast.plays}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center pb-8">
        <Link to="/getstarted" className="liquid-glass text-white rounded-full font-medium px-8 py-3 hover:bg-white/10 transition-colors">
          Start a Podcast
        </Link>
      </div>
    </div>
  );
}
