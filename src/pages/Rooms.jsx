import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';

function Rooms() {
  const [activeTab, setActiveTab] = useState('AlCoder markazi');
  const tabs = ['AlCoder markazi', 'Fizika va Matematika', '4-maktab', 'Niner markazi', 'IELTS full mock', 'IELTS full mock centre', 'Arxiv'];

  const rooms = [
    { id: 1, name: 'genious room', capacity: 15 },
    { id: 2, name: 'Impact room', capacity: 12 },
    { id: 3, name: '1A', capacity: 25 },
    { id: 4, name: '205-xona', capacity: 32 },
    { id: 5, name: '16-xona', capacity: 18 },
    { id: 6, name: '5 xona', capacity: 30 },
    { id: 7, name: 'IELTS with Islombek', capacity: 20 },
    { id: 8, name: 'Beginner', capacity: 18 },
    { id: 9, name: '99', capacity: 25 },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Boshqarish</h1>
        <div className="flex bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 w-64 items-center gap-2">
           <Search size={16} className="text-gray-400" />
           <input type="text" placeholder="Qidirish..." className="bg-transparent text-sm w-full outline-none text-gray-700" />
        </div>
      </div>

      <div className="flex overflow-x-auto border-b border-gray-200">
        <div className="flex space-x-6 px-1">
          {['Kurslar', 'Xonalar', 'Filiallar', 'Hodimlar', 'Sabablar', 'Rollar', 'Coin', 'Xabar yuborish', 'Tekshiruv'].map((t) => (
             <button 
                key={t}
                className={`pb-3 text-sm font-medium ${t === 'Xonalar' ? 'text-[#8b5cf6] border-b-2 border-[#8b5cf6]' : 'text-gray-500 hover:text-gray-700'}`}
             >
               {t}
             </button>
          ))}
        </div>
      </div>

      <div className="bg-white border text-gray-800 border-gray-100 rounded-xl flex-1 flex flex-col overflow-hidden shadow-sm">
         <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold">Xonalar</h2>
              <button className="text-gray-400 hover:text-gray-600">🔄</button>
            </div>
            <button className="bg-[#8b5cf6] hover:bg-[#7c3aed] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
              <Plus size={16} />
              Xonani qo'shish
            </button>
         </div>
         
         <div className="px-6 pt-4 border-b border-gray-100 overflow-x-auto">
            <div className="flex gap-2">
               {tabs.map((tab) => (
                  <button 
                     key={tab}
                     onClick={() => setActiveTab(tab)}
                     className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-[#f3f0ff] text-[#8b5cf6]' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                     {tab}
                  </button>
               ))}
            </div>
         </div>

         <div className="p-6 flex-1 overflow-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {rooms.map((room) => (
                  <div key={room.id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between hover:border-gray-300 transition-colors cursor-pointer shadow-sm relative group">
                     <div>
                        <h3 className="text-sm font-bold text-gray-800 mb-1">{room.name}</h3>
                        <p className="text-xs text-gray-500">Sig'imi: {room.capacity}</p>
                     </div>
                     <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-gray-400 hover:text-red-500 rounded"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg></button>
                        <button className="p-1.5 text-gray-400 hover:text-blue-500 rounded"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></button>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

export default Rooms;
