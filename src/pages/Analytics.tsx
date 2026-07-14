import { Link } from "react-router-dom";
import { TrendingUp, Users, Video, Clock, BarChart3, ArrowUpRight, ArrowDownRight } from "lucide-react";

const METRICS = [
  { label: "Total Meetings", value: "1,247", change: "+18%", up: true, icon: Video },
  { label: "Active Users", value: "8,432", change: "+24%", up: true, icon: Users },
  { label: "Avg Duration", value: "32m", change: "+5%", up: true, icon: Clock },
  { label: "Hours Saved", value: "12.4K", change: "+31%", up: true, icon: TrendingUp },
];

const RECENT = [
  { name: "Team Standup", time: "2 min ago", participants: 6, duration: "15m" },
  { name: "Client Review", time: "1 hour ago", participants: 4, duration: "45m" },
  { name: "Sprint Planning", time: "3 hours ago", participants: 8, duration: "1h 2m" },
  { name: "Design Sync", time: "5 hours ago", participants: 3, duration: "28m" },
];

export default function Analytics() {
  return (
    <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 gap-6">
      <div className="animate-blur-fade-up" style={{ animationDelay: "100ms" }}>
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-gray-400 mt-2 text-base sm:text-lg">Track your team's collaboration metrics and engagement.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 animate-blur-fade-up" style={{ animationDelay: "200ms" }}>
        {METRICS.map((metric) => (
          <div key={metric.label} className="liquid-glass rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <metric.icon size={20} className="text-white/60" />
              <span className={`flex items-center gap-0.5 text-xs font-medium ${metric.up ? "text-green-400" : "text-red-400"}`}>
                {metric.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {metric.change}
              </span>
            </div>
            <p className="text-white text-2xl sm:text-3xl font-bold">{metric.value}</p>
            <p className="text-gray-400 text-xs mt-1">{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="liquid-glass rounded-2xl p-5 sm:p-6 animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Meeting Activity</h3>
          <div className="flex items-center gap-2">
            {["7D", "30D", "90D"].map((period) => (
              <button key={period} className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${period === "30D" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white"}`}>
                {period}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-32 sm:h-40">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88, 50, 72, 68, 82, 58, 92, 78, 85, 62, 70, 55, 80].map((h, i) => (
            <div key={i} className="flex-1 bg-gradient-to-t from-teal-600 to-blue-500 rounded-t-sm opacity-70 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>

      {/* Recent Meetings */}
      <div className="animate-blur-fade-up" style={{ animationDelay: "400ms" }}>
        <h3 className="text-white text-lg font-medium mb-3">Recent Meetings</h3>
        <div className="flex flex-col gap-2">
          {RECENT.map((meeting) => (
            <div key={meeting.name} className="liquid-glass rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <BarChart3 size={18} className="text-white/60" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{meeting.name}</h4>
                  <p className="text-gray-500 text-xs">{meeting.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="hidden sm:block">{meeting.participants} people</span>
                <span>{meeting.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center pb-8">
        <Link to="/getstarted" className="liquid-glass text-white rounded-full font-medium px-8 py-3 hover:bg-white/10 transition-colors">
          View Full Dashboard
        </Link>
      </div>
    </div>
  );
}
