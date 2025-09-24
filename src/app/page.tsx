 "use client"

import React, { useState } from "react";

export default function HomePage() {
  // Themes setup
  const themes = {
    black: { bg: "bg-gradient-to-br from-black via-gray-900 to-gray-800", text: "text-white", accent: "border-gray-600" },
    white: { bg: "bg-gradient-to-br from-white via-gray-100 to-gray-50", text: "text-gray-900", accent: "border-gray-200" },
    red: { bg: "bg-gradient-to-br from-red-600 via-red-500 to-red-400", text: "text-white", accent: "border-red-300" },
    green: { bg: "bg-gradient-to-br from-green-700 via-green-600 to-green-400", text: "text-white", accent: "border-green-300" },
    yellow: { bg: "bg-gradient-to-br from-yellow-400 via-yellow-300 to-yellow-200", text: "text-gray-900", accent: "border-yellow-300" },
    mix: { bg: "bg-gradient-to-br from-purple-700 via-pink-500 to-yellow-300", text: "text-white", accent: "border-pink-300" }
  };

  const [activeTheme, setActiveTheme] = useState("black");
  const current = themes[activeTheme];

  return (
    <main className={`min-h-screen ${current.bg} ${current.text} transition-all duration-700`}> 
      <header className="px-6 py-6 flex items-center justify-between border-b border-white/20">
        <h1 className="font-extrabold text-3xl tracking-tight">Welcome to Shoaib&apos;s Home Page</h1>
        <nav className="flex gap-3">
          {Object.keys(themes).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTheme(key)}
              className={`px-3 py-1 rounded-md border ${current.accent} ${activeTheme === key ? 'scale-105 shadow-lg' : 'opacity-90'} transition-all duration-200`}
            >
              {key}
            </button>
          ))}
        </nav>
      </header>

      <section className="px-6 py-16 max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-4">Dynamic Multi-Theme Home</h2>
        <p className="text-lg opacity-90 mb-6">This homepage supports <span className="font-semibold">Black, White, Red, Green, Yellow, and Mixed</span> themes. Switch between them instantly with the buttons above.</p>

        <div className={`rounded-xl p-6 border ${current.accent} max-w-md mx-auto`}> 
          <h3 className="font-bold text-2xl mb-2">Live Preview</h3>
          <p className="opacity-80">Current active theme: <span className="font-semibold capitalize">{activeTheme}</span></p>
          <div className="mt-4 flex gap-3 justify-center">
            <button className={`px-4 py-2 rounded-md border ${current.accent}`}>Primary</button>
            <button className="px-4 py-2 rounded-md border">Secondary</button>
          </div>
        </div>
      </section>

      <footer className="px-6 py-6 border-t border-white/20 text-center opacity-80">
        <p className="text-sm">Next.js 15 · Home Page with 6 Themes · Built by Shoaib</p>
      </footer>
    </main>
  );
}
