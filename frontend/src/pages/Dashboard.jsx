import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify"; 
import { useAuth } from "../AuthContext";
import GenPlanner from '../Schedules/GenPlanner';
import MergeSortCode from './MergeSortAnimation'
import { 
  CheckCircle2, 
  Clock, 
  Code2, 
  Sparkles, 
  Calendar as CalendarIcon,
  ChevronRight,
  TrendingUp,
  BookOpen,
  RefreshCw,
  Zap
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [greeting, setGreeting] = useState("");
  
  const [planId, setPlanId] = useState(null);
  const [todayTasks, setTodayTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, hours: 0 });
  const [loading, setLoading] = useState(true);

  const getTodayString = () => new Date().toISOString().split('T')[0];
  const API_BASE = "http://localhost:3004/api/v1/scheduler";

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    fetchTodayPlan();
  }, []);

  const fetchTodayPlan = async () => {
    try {
      const res = await axios.get(`${API_BASE}/`, { withCredentials: true });

      if (res.data.success && res.data.plan) {
        setPlanId(res.data.plan._id);
        const todayStr = getTodayString();
        const todaySchedule = res.data.plan.schedule.find(day => 
          day.date.split('T')[0] === todayStr
        );

        if (todaySchedule) {
          setTodayTasks(todaySchedule.tasks || []);
          calculateStats(todaySchedule.tasks || []);
        }
      }
    } catch (error) {
      console.error("Error fetching dashboard plan:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (tasks) => {
    const completed = tasks.filter(t => t.isCompleted).length;
    const totalHours = tasks.reduce((acc, curr) => acc + (curr.allocatedHours || 0), 0);
    setStats({
      total: tasks.length,
      completed: completed,
      hours: totalHours.toFixed(1)
    });
  };

  const handleMarkDone = async (e, topicId) => {
    e.stopPropagation(); 
    if (!planId) return;

    const updatedTasks = todayTasks.map(task => 
      task.topicId === topicId ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTodayTasks(updatedTasks);
    calculateStats(updatedTasks);

    try {
      const todayDate = getTodayString();
      const res = await axios.post(`${API_BASE}/mark-complete`, {
        planId: planId,
        date: todayDate, 
        topicId
      }, { withCredentials: true });
      
      if (res.data.success && res.data.plan) {
        const todayStr = getTodayString();
        const todaySchedule = res.data.plan.schedule.find(day => 
          day.date.split('T')[0] === todayStr
        );
        if (todaySchedule) {
          setTodayTasks(todaySchedule.tasks || []);
          calculateStats(todaySchedule.tasks || []);
        }
      }
      toast.success("Progress updated!");
    } catch (error) {
      console.error("Failed to update status", error);
      toast.error("Failed to save progress");
      fetchTodayPlan(); 
    }
  };

  const handleViewSchedule = () => {
    navigate("/schedule");
  };

  const getTaskIcon = (type) => {
    if (type === 'problem_solving') return <Code2 className="w-4 h-4" />;
    if (type === 'revision') return <RefreshCw className="w-4 h-4" />;
    return <BookOpen className="w-4 h-4" />;
  };

  return (

    <div className="min-h-screen bg-slate-50 p-6 md:p-8 font-sans text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">

        <div className="mb-8 mt-4">
          <h1 className="text-3xl font-extrabold text-slate-800 flex items-center gap-2">
            {greeting}, {user?.fullName || user?.name || "Scholar"} <span className="text-2xl">😊</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          

          <div className="lg:col-span-2 space-y-6">
            
   
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[200px] border-t-4">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Today's Plan</h3>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className={`w-4 h-4 ${stats.completed === stats.total && stats.total > 0 ? 'text-emerald-500' : 'text-slate-400'}`} /> 
                    {stats.completed}/{stats.total}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-slate-400" /> {stats.hours}h
                  </span>
                </div>
              </div>
              
              <div className="divide-y divide-slate-50">
                {loading ? (
                  <div className="p-8 text-center text-slate-400">Loading your plan...</div>
                ) : todayTasks.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="text-slate-400 mb-2">No tasks scheduled for today!</div>
                    <button onClick={() => setIsPlannerOpen(true)} className="text-blue-600 text-sm font-medium hover:underline">
                      Generate a new plan?
                    </button>
                  </div>
                ) : (
                  todayTasks.map((task, index) => (
                    <div 
                      key={index} 
                      className={`p-5 transition-colors group cursor-pointer ${task.isCompleted ? 'bg-slate-50/50' : 'hover:bg-blue-50/50'}`} 
                      onClick={handleViewSchedule}
                    >
                      <div className="flex items-start gap-4">
                        <button 
                          onClick={(e) => handleMarkDone(e, task.topicId)}
                          className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all z-10
                            ${task.isCompleted 
                              ? 'bg-emerald-500 border-emerald-500 shadow-sm scale-110' 
                              : 'border-slate-300 hover:border-blue-500 hover:bg-blue-50'
                            }`}
                        >
                          {task.isCompleted && <CheckCircle2 className="w-4 h-4 text-white" />}
                        </button>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <h4 className={`font-semibold text-slate-900 transition-all ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>
                              {task.title}
                            </h4>
                            <span className="text-slate-400">{getTaskIcon(task.type)}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded capitalize">
                              {task.type ? task.type.replace('_', ' ') : 'Task'}
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {task.allocatedHours}h
                            </span>
                            {task.notes && (
                              <span className="text-xs text-slate-500 max-w-[200px] truncate">• {task.notes}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
             
              <div 
                onClick={() => setIsPlannerOpen(true)}
                className="relative overflow-hidden bg-gradient-to-br from-purple-600 to-blue-600 p-5 rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-all group text-white transform hover:-translate-y-1"
              >
                <div className="relative z-10 flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl text-white">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/70 group-hover:text-white" />
                </div>
                <h3 className="relative z-10 font-bold text-xl">Generate Study Plan</h3>
                <p className="relative z-10 text-sm text-blue-100 mt-1">AI-powered scheduling</p>
                
          
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all"></div>
              </div>


              <div 
                onClick={handleViewSchedule}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 border-t-4 cursor-pointer hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500" />
                </div>
                <h3 className="font-bold text-slate-900">View Schedule</h3>
                <p className="text-sm text-slate-500 mt-1">Calendar & list view</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 border-t-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-900">Overall Progress</h3>
                <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +12% this week
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Daily Goal</span>
                <span className="font-bold text-slate-900">
                  {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
                <div 
                  className="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <div className="text-lg font-bold text-slate-900">{stats.completed}</div>
                  <div className="text-xs text-slate-500">Done</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <div className="text-lg font-bold text-slate-900">{stats.total - stats.completed}</div>
                  <div className="text-xs text-slate-500">Remaining</div>
                </div>
                <div className="p-3 bg-blue-50 text-blue-700 rounded-xl">
                  <div className="text-lg font-bold">{stats.hours}</div>
                  <div className="text-xs text-blue-600/70">Est. Hours</div>
                </div>
              </div>
            </div>

      
            <div className="bg-white rounded-2xl shadow-sm border flex flex-col overflow-hidden border-t-4 border-purple-500">
             
               
           
               <div className="w-full h-auto bg-gray-900 relative">
                   <MergeSortCode />
               </div>
            </div>

          </div>
        </div>
      </div>
      
      <GenPlanner isOpen={isPlannerOpen} onClose={() => setIsPlannerOpen(false)} />
    </div>
  );
};

export default Dashboard;