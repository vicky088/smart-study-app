import React from 'react';
import landingimage from '../assets/landing.svg';
import settingsimg from '../assets/setting.svg';
import stopwastetime from '../assets/stopwaste.svg';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full overflow-hidden font-sans bg-slate-50">
      
      {/* --- GLOBAL STYLES & ANIMATIONS --- */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .animate-fade-in { animation: fadeInUp 1s ease-out forwards; }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>

      {/* --- BACKGROUND DECORATION (Applies to whole page) --- */}
      <div className="absolute top-0 right-0 w-[70%] h-[120vh] bg-gradient-to-l from-violet-500/30 via-purple-300/30 to-transparent blur-[100px] pointer-events-none" />
      <div className="absolute top-[20%] right-0 transform translate-x-1/4 w-96 h-96 bg-purple-400/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[80%] -left-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left: Text */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#0B212F] leading-tight">
              Create AI Based <br />
              <span className="text-[#0B212F]">Study Planner</span>
            </h1>
            
            <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
              Make your daily planner and track your progress. 
              Our AI analyzes your subjects and deadlines to ensure your overall academic growth.
            </p>

            <div className="pt-4">
              <button 
                className="bg-[#8B5CF6] hover:bg-[#7c3aed] text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer" 
                onClick={() => navigate('/login')}
              >
                Try a Demo!
              </button>
            </div>
          </div>

          {/* Right: Image */}
          <div className="flex justify-center md:justify-end animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <img 
              src={landingimage}
              alt="AI Study Illustration" 
              className="w-full max-w-[500px] object-contain drop-shadow-xl animate-float"
            />
          </div>
        </div>
      </section>

      {/* ================= BENEFITS SECTION ================= */}
      <section className="relative py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Settings Image */}
          <div className="flex justify-center md:justify-start order-2 md:order-1">
            <img 
              src={settingsimg} 
              alt="Effective Settings" 
              className="w-full max-w-[400px] object-contain drop-shadow-lg animate-float"
              style={{ animationDuration: '7s' }} // Slightly different speed
            />
          </div>

          {/* Right: Text Content */}
          <div className="space-y-6 order-1 md:order-2">
            <span className="bg-[#8B5CF6] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Benefits
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0B212F]">
              Why Smart Study is <br /> Effective.
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Traditional planning is rigid. Our AI Planner adapts to your speed, 
              ensuring you cover every topic without feeling overwhelmed.
            </p>

            <ul className="space-y-4 pt-2">
              {[
                "AI-Generated Daily Schedules",
                "Real-time Progress Tracking",
                "Adaptive Re-planning for Missed Tasks",
                "Visual Calendar & Analytics"
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="text-[#8B5CF6] w-6 h-6" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* ================= STOP WASTING TIME SECTION ================= */}
      <section className="relative py-20 pb-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div className="space-y-6">
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Efficiency
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0B212F]">
              Stop Wasting Time!
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Stop spending hours manually creating timetables that you might not follow. 
              Let Smart Study handle the logistics so you can focus purely on learning.
            </p>
            <p className="text-gray-500 font-medium">
              Smart Study allows you to enhance your learning experience no matter if 
              you're a college student, high school student, or professional.
            </p>
          </div>

          {/* Right: Stopwatch Image */}
          <div className="flex justify-center md:justify-end">
            <img 
              src={stopwastetime} 
              alt="Stop Wasting Time" 
              className="w-full max-w-[400px] object-contain drop-shadow-lg animate-float" 
              style={{ animationDuration: '8s' }}
            />
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;