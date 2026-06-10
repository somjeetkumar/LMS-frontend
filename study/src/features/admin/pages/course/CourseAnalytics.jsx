import React from 'react';

const CourseAnalytics = () => {
  // Static Analytics Data
  const mainStats = [
    { label: "Total Revenue", value: "₹4,28,500", growth: "+12.5%", icon: "💰", trend: "up" },
    { label: "Total Enrollments", value: "2,840", growth: "+18.2%", icon: "🎓", trend: "up" },
    { label: "Avg. Completion", value: "72.4%", growth: "-2.1%", icon: "✅", trend: "down" },
    { label: "Active Students", value: "1,120", growth: "+5.4%", icon: "🔥", trend: "up" },
  ];

  const topCourses = [
    { title: "Advanced English Grammar", sales: "840", revenue: "₹2,10,000", rating: "4.9" },
    { title: "Spoken English Mastery", sales: "620", revenue: "₹1,55,000", rating: "4.8" },
    { title: "IELTS Preparation", sales: "410", revenue: "₹1,02,500", rating: "4.7" },
  ];

  const recentActivity = [
    { user: "Amit Kumar", action: "Enrolled in", target: "Grammar Pro", time: "2 mins ago" },
    { user: "Sonal Singh", action: "Completed", target: "Lesson 4: Tenses", time: "15 mins ago" },
    { user: "Rahul Jha", action: "Purchased", target: "Full Access", time: "1 hour ago" },
  ];

  return (
    <div className="p-6 lg:p-10 min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Analytics</h1>
          <p className="text-gray-400 mt-1">Real-time performance metrics for your coaching platform.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
          {['1D', '1W', '1M', '1Y'].map((range) => (
            <button key={range} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${range === '1M' ? 'bg-purple-600 text-white' : 'text-gray-500 hover:text-white'}`}>
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mainStats.map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] hover:border-purple-500/30 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="text-3xl bg-white/5 w-12 h-12 flex items-center justify-center rounded-2xl group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${stat.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  {stat.growth}
                </span>
              </div>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Charts Section Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Revenue Chart Area */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex flex-col min-h-[400px]">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Revenue & Enrollment Growth</h3>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-2 text-purple-400"><span className="w-3 h-3 bg-purple-500 rounded-full"></span> Revenue</div>
                <div className="flex items-center gap-2 text-blue-400"><span className="w-3 h-3 bg-blue-500 rounded-full"></span> Users</div>
              </div>
            </div>
            {/* Placeholder for Chart.js / Recharts */}
            <div className="flex-1 w-full bg-black/20 rounded-3xl border border-white/5 flex items-end justify-around p-6 gap-2">
              {[40, 70, 45, 90, 65, 80, 50, 95, 60, 75, 40, 85].map((h, i) => (
                <div key={i} className="w-full bg-gradient-to-t from-purple-600/20 to-purple-500 rounded-t-lg transition-all hover:brightness-125" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

          {/* Popular Subjects / Doughnut Placeholder */}
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
            <h3 className="text-xl font-bold mb-6">Course Distribution</h3>
            <div className="aspect-square rounded-full border-[16px] border-white/5 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[16px] border-t-purple-600 border-r-blue-500 border-b-pink-500 border-l-transparent rotate-45"></div>
              <div className="text-center">
                <p className="text-3xl font-bold">8</p>
                <p className="text-xs text-gray-500 uppercase">Categories</p>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <div className="flex justify-between text-sm"><span className="text-gray-400">Grammar</span><span className="font-bold">45%</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Speaking</span><span className="font-bold">30%</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Business</span><span className="font-bold">25%</span></div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Top Performers & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Courses Table */}
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-white/5">
              <h3 className="text-xl font-bold">Top Performing Courses</h3>
            </div>
            <div className="p-4">
              {topCourses.map((course, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center text-purple-400 font-bold">#{i+1}</div>
                    <div>
                      <p className="font-bold">{course.title}</p>
                      <p className="text-xs text-gray-500">{course.sales} Students Enrolled</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-400">{course.revenue}</p>
                    <p className="text-xs text-gray-500">⭐ {course.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-white/5">
              <h3 className="text-xl font-bold">Student Activity Feed</h3>
            </div>
            <div className="p-4 space-y-2">
              {recentActivity.map((act, i) => (
                <div key={i} className="flex items-start gap-4 p-4">
                  <div className="w-2 h-2 mt-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]"></div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-bold text-gray-200">{act.user}</span> 
                      <span className="text-gray-500"> {act.action} </span>
                      <span className="text-purple-400 font-medium">{act.target}</span>
                    </p>
                    <p className="text-[10px] text-gray-600 uppercase mt-1 font-bold">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseAnalytics;