import React, { useEffect, useRef, useState } from 'react';
import { Clock, Layers, Users, Brain, Code, Database, Wind, Zap } from 'lucide-react';


function Home() {
  const [currentText, setCurrentText] = useState('');
  const charIndexRef = useRef(0);
  const intervalRef = useRef(null);
  const restartTimeoutRef = useRef(null);

  const fullText = `  bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]`;

  const typingSpeed = 30;    // ms per character
  const restartDelay = 1500; // pause before restarting (ms)


  useEffect(() => {
    function startTyping() {
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        if (charIndexRef.current < fullText.length) {
          setCurrentText(prev => prev + fullText.charAt(charIndexRef.current));
          charIndexRef.current += 1;
        } else {
          
          clearInterval(intervalRef.current);
          intervalRef.current = null;

          restartTimeoutRef.current = setTimeout(() => {
            setCurrentText('');
            charIndexRef.current = 0;
            startTyping();
          }, restartDelay);
        }
      }, typingSpeed);
    }

    startTyping();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
    };

  }, []);

  
  const techItems = [
    { name: 'C++', icon: Code, color: 'from-blue-500 to-blue-700' },
    { name: 'Python', icon: Brain, color: 'from-yellow-400 to-yellow-600' },
    { name: 'TS', icon: Code, color: 'from-blue-400 to-blue-600' },
    { name: 'HTML', icon: Code, color: 'from-orange-500 to-orange-700' },
    { name: 'React', icon: Wind, color: 'from-cyan-400 to-cyan-600' },
    { name: 'Node', icon: Database, color: 'from-green-500 to-green-700' },
    { name: 'JS', icon: Code, color: 'from-yellow-400 to-yellow-500' },
    { name: 'CSS', icon: Zap, color: 'from-pink-500 to-pink-600' },
  ];

  return (
    <div className="min-h-screen bg-[#121212] text-white overflow-x-hidden">
      {/* Header (Copied from your original code) */}
      <header className="w-full border-b border-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 text-center">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent tracking-tight mb-6 leading-tight">
            Algo<span className="text-green-400">Optimiser</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Revolutionize your algorithms with intelligent optimization tools. Visualize, analyze, and enhance performance in real-time.
          </p>
          <button className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold rounded-full shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300 overflow-hidden">
            <span className="relative z-10 flex items-center space-x-3">
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <span>Explore Algorithms</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -skew-x-12 pointer-events-none"></div>
          </button>
        </div>
      </header>

      {/* Main / Editor (Copied from your original code) */}
      <main className="w-full pr-1">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="relative mt-8 min-h-[300px]">
            <div className="w-full lg:w-96 lg:absolute lg:top-0 lg:right-1">
              <div
                className="group relative bg-gray-700 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-green-500/50 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400/30"
                tabIndex={0}
                aria-label="Code editor preview"
              >
                {/* Editor Window Header */}
                <div className="flex items-center bg-gray-600 px-4 py-2 border-b border-gray-700">
                  <div className="flex space-x-2 mr-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-green-300 font-mono text-sm flex items-center">
                    <span className="mr-2 animate-pulse">●</span>
                    bubble_sort.py
                  </div>
                </div>

                {/* Editor Body */}
                <div className="bg-gray-900 text-green-300 p-5 min-h-[220px] max-h-[500px] overflow-auto font-mono text-sm">
                  <pre className="whitespace-pre-wrap">
                    <code>
                      {currentText}
                      <span className="inline-block ml-1 animate-blink" aria-hidden="true">|</span>
                    </code>
                  </pre>
                </div>

                {/* subtle gradient glow on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                     style={{ background: 'linear-gradient(90deg, rgba(72,187,120,0.06), rgba(59,130,246,0.04))' }} />
              </div>
            </div>
            <div className="pt-6 lg:pt-0"></div>
          </div>
        </div>
      </main>

      



    
      {/* This is the single "Community" section from your original code */}
      <section className="py-20 px-4 lg:px-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="flex flex-col">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-purple-400 font-semibold">Decades of coding, shared with you</span>
            </div>
            <h3 className="text-2xl md:text-5xl font-bold text-white mb-6">
          Join Our Growing Community
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
We’re just getting started, solving algorithms daily, learning together, and leveling up our coding skills one challenge at a time.
            </p>
          </div>

          {/* Tech Icon Grid */}
          <div className="relative grid grid-cols-4 gap-4 md:gap-6 transform md:rotate-[-10deg] md:scale-110">
            {techItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className={`relative w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br ${item.color} rounded-2xl shadow-lg flex flex-col items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl`}
                  style={{ zIndex: index, marginLeft: index % 4 * 5 - 10, marginTop: Math.floor(index / 4) * 5 - 10 }}
                >
                  <Icon className="w-8 h-8 md:w-10 md:h-10 text-white/80 mb-1" />
                  <span className="text-white font-bold text-sm">{item.name}</span>
                  <div className="absolute inset-0 bg-black/10 rounded-2xl"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* caret blink animation (Copied from your original code) */}
      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-start infinite;
        }
      `}</style>
    </div>
  );
}
export default Home;
