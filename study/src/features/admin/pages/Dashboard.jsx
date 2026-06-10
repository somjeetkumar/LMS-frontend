import React from "react";
import Sidebar from "../components/Sidebar.jsx";

export default function Dashboard() {
  const stats = [
    {
      label: "Course Total",
      value: "42",
      icon: "📚",
      color: "from-blue-500",
      trend: "+3 this month",
    },
    {
      label: "Total Head Teacher",
      value: "12",
      icon: "👨‍💼",
      color: "from-purple-500",
      trend: "Stable",
    },
    {
      label: "Total Teacher",
      value: "85",
      icon: "👩‍🏫",
      color: "from-indigo-500",
      trend: "+12% growth",
    },
    {
      label: "Total Student",
      value: "1,240",
      icon: "🎓",
      color: "from-pink-500",
      trend: "+145 new",
    },
    {
      label: "Total Subject",
      value: "156",
      icon: "📖",
      color: "from-orange-500",
      trend: "Across 12 depts",
    },
    {
      label: "Total Chapter",
      value: "2,840",
      icon: "📑",
      color: "from-emerald-500",
      trend: "98% digitized",
    },
  ];

  return (
    <div>

          {/* Your Dashboard Content Here */}
          <div className="p-6 lg:p-10 space-y-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">
                  System Overview
                </h1>
                <p className="text-gray-400 mt-1">
                  Welcome back, Admin. Here's what's happening today.
                </p>
              </div>
              <div className="flex gap-3">
                <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 transition-all">
                  Download Report
                </button>
                {/* <button className="px-5 py-2.5 bg-purple-600 rounded-xl text-sm font-bold text-white shadow-lg shadow-purple-500/20 hover:bg-purple-700 transition-all">
            + New Course
          </button> */}
              </div>
            </div>

            {/* Stats Grid - The "Red Session" Components */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 border border-white/10 rounded-[2rem] p-6 hover:border-purple-500/50 transition-all duration-500 overflow-hidden"
                >
                  {/* Background Glow Effect on Hover */}
                  <div
                    className={`absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br ${stat.color} to-transparent blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                  />

                  <div className="flex items-start justify-between relative z-10">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} to-transparent flex items-center justify-center text-2xl shadow-inner`}
                        >
                          {stat.icon}
                        </div>
                        <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                          {stat.label}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-4xl font-bold text-white">
                          {stat.value}
                        </h2>
                        {/* <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <span className="text-emerald-400 font-bold">↑</span> {stat.trend}
                  </p> */}
                      </div>
                    </div>

                    {/* Minimal Chart Graphic (Visual Decoration) */}
                    <div className="h-16 w-24 flex items-end gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
                      {[40, 70, 45, 90, 65].map((h, i) => (
                        <div
                          key={i}
                          className={`flex-1 bg-gradient-to-t ${stat.color} to-white/10 rounded-full`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions / Recent Activity Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
              <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-[2rem] p-8 h-[300px] flex items-center justify-center text-gray-500 italic">
                Main Attendance/Revenue Chart will go here...
              </div>
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 h-[300px] flex items-center justify-center text-gray-500 italic text-center">
                Recent Teacher Logins...
              </div>
            </div>
          </div>
       
    </div>
  );
}
