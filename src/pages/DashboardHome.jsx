import React from 'react';

function DashboardHome() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Welcome text */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-800 mb-1">Salom, creator!</h1>
        <p className="text-sm text-gray-500">CRM platformasiga xush kelibsiz!</p>
      </div>

      {/* Dashboard Cards Area */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Card 1 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center gap-2">
          <div className="text-xs font-medium text-gray-500">Talabalar</div>
          <div className="text-xl font-bold text-gray-800">1</div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center gap-2">
          <div className="text-xs font-medium text-gray-500">O'qituvchilar</div>
          <div className="text-xl font-bold text-gray-800">0</div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center gap-2">
          <div className="text-xs font-medium text-gray-500">Guruhlar</div>
          <div className="text-xl font-bold text-gray-800">0</div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center gap-2">
          <div className="text-xs font-medium text-gray-500">Kurslar</div>
          <div className="text-xl font-bold text-gray-800">0</div>
        </div>

      </div>

      {/* Table Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-medium text-sm text-gray-700">Dars Jadvali</h3>
        </div>
        
        <div className="p-8 text-center text-gray-500 text-sm">
          Ma'lumot topilmadi
        </div>
      </div>
      
    </div>
  );
}

export default DashboardHome;
