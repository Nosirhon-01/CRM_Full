import React, { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Users, BookOpen, GraduationCap, DollarSign, Settings, ChevronRight, Menu } from 'lucide-react';

function DashboardLayout() {
  const [boshqarishOpen, setBoshqarishOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#fbfbfb]">
      
      {/* Sidebar Box */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col pt-3 z-10 transition-all duration-300">
        <div className="px-6 mb-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#fdf5e6]">
            <img src="/logo.png" alt="EduCoin" className="w-6 h-6 object-contain hidden" />
            <span className="text-[#8b5cf6] font-bold text-xl">e</span>
          </div>
          <h1 className="text-xl font-bold text-gray-800">EduCoin</h1>
          <button className="ml-auto text-gray-400 p-1 hover:bg-gray-100 rounded-md">
            <Menu size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1 overflow-y-auto pb-6">
          <NavLink to="/" end className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <Home size={18} />
            Asosiy
          </NavLink>
          
          <NavLink to="/teachers" className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <BookOpen size={18} />
            O'qituvchilar
          </NavLink>
          
          <NavLink to="/groups" className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <Users size={18} />
            Guruhlar
          </NavLink>
          
          <NavLink to="/students" className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <GraduationCap size={18} />
            Talabalar
          </NavLink>

          <NavLink to="/finance" className={({isActive}) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <DollarSign size={18} />
            Moliya
            <span className="ml-auto text-yellow-500">👑</span>
          </NavLink>

          <div className="pt-2">
            <button 
              onClick={() => setBoshqarishOpen(!boshqarishOpen)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${boshqarishOpen ? 'bg-[#8b5cf6] text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
            >
              <div className="flex items-center gap-3">
                <Settings size={18} />
                Boshqarish
              </div>
              <ChevronRight size={16} className={`transition-transform duration-200 ${boshqarishOpen ? 'rotate-90' : ''}`} />
            </button>
            
            {boshqarishOpen && (
              <div className="mt-1 pl-10 space-y-1">
                <NavLink to="/management/courses" className={({isActive}) => `block py-2 text-sm ${isActive ? 'text-[#8b5cf6] font-medium' : 'text-gray-500 hover:text-gray-800'}`}>Kurslar</NavLink>
                <NavLink to="/management/rooms" className={({isActive}) => `block py-2 text-sm ${isActive ? 'text-[#8b5cf6] font-medium' : 'text-gray-500 hover:text-gray-800'}`}>Xonalar</NavLink>
                <NavLink to="/management/branches" className={({isActive}) => `block py-2 text-sm ${isActive ? 'text-[#8b5cf6] font-medium' : 'text-gray-500 hover:text-gray-800'}`}>Filiallar</NavLink>
                <NavLink to="/management/employees" className={({isActive}) => `block py-2 text-sm ${isActive ? 'text-[#8b5cf6] font-medium' : 'text-gray-500 hover:text-gray-800'}`}>Hodimlar</NavLink>
              </div>
            )}
          </div>
          
        </nav>
        
        {/* Subscription Info Box */}
        <div className="p-4 m-3 bg-[#fbfbfb] rounded-xl border border-gray-100 flex flex-col gap-2">
          <div className="flex items-start gap-3">
            <div className="bg-orange-100 p-1.5 rounded text-orange-600 text-lg">📝</div>
            <div>
              <div className="text-sm font-semibold text-gray-800">Obuna</div>
              <div className="text-[10px] text-red-500 mt-1">Obunangiz tugagan</div>
            </div>
          </div>
          <button className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white text-xs font-medium py-2 rounded flex items-center justify-center gap-1 transition-colors">
            ⚡ Obunani yangilash
          </button>
        </div>

      </aside>

      {/* Main Content Box */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header Bar */}
        <header className="h-16 flex items-center justify-between px-6 shrink-0 bg-white shadow-sm z-0">
          <div className="flex-1 flex items-center">
            {/* Action buttons could go here */}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">AlCoder markazi</span>
            <select className="text-sm border-0 focus:ring-0 text-gray-600 py-1 bg-transparent cursor-pointer font-medium">
              <option>O'zbekcha</option>
              <option>English</option>
            </select>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50">🔔</button>
              <button className="w-8 h-8 rounded-full flex items-center justify-center bg-[#252d4a] text-white">🌙</button>
              <div className="w-8 h-8 bg-gray-200 rounded-full border border-gray-300 overflow-hidden cursor-pointer">
                 <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page */}
        <div className="flex-1 overflow-auto p-6 relative">
          <Outlet />
        </div>
        
      </main>
      
    </div>
  );
}

export default DashboardLayout;
