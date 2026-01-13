import React, { useState, useEffect } from 'react';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Marketplace } from './pages/Marketplace';
import { LearningCenter } from './pages/LearningCenter';
import { PageView, Product, User } from './types';
import { mockProducts, mockStats, mockUser, mockCourses, delay } from './services/mockDb';
import { AICopywriterModal } from './components/AICopywriterModal';
import { MentorChat } from './components/MentorChat';
import { Layout, LayoutDashboard, ShoppingBag, LogOut, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.LANDING);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedProductForAI, setSelectedProductForAI] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  // Simulate checking session
  useEffect(() => {
    const checkSession = async () => {
      // In a real app, verify token here
      const storedUser = localStorage.getItem('kampung_user');
      if (storedUser) {
        setLoading(true);
        await delay(800);
        setCurrentUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
        setCurrentPage(PageView.DASHBOARD);
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  const handleLogin = async () => {
    setLoading(true);
    await delay(1200); // Simulate API request
    setIsAuthenticated(true);
    setCurrentUser(mockUser);
    localStorage.setItem('kampung_user', JSON.stringify(mockUser));
    setCurrentPage(PageView.DASHBOARD);
    setLoading(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('kampung_user');
    setCurrentPage(PageView.LANDING);
  };

  const handleNavigate = (page: PageView) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
         <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
         <p className="text-gray-500 font-medium">Memuat Kampung...</p>
      </div>
    );
  }

  // Unauthenticated View
  if (!isAuthenticated) {
    return (
      <Landing 
        onLoginClick={handleLogin} 
        onRegisterClick={handleLogin} 
      />
    );
  }

  // Authenticated Layout
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-30">
        <span className="text-xl font-bold">Kampung<span className="text-emerald-500">Affiliator</span></span>
        <button className="p-2 rounded-md hover:bg-gray-100">
           <Layout className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
        <div className="p-6 border-b border-gray-100">
          <span className="text-2xl font-bold">Kampung<span className="text-emerald-500">ID</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => handleNavigate(PageView.DASHBOARD)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-bold active:scale-95 ${
              currentPage === PageView.DASHBOARD 
                ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Katalog Kelas
          </button>
          
          <button
            onClick={() => handleNavigate(PageView.MARKETPLACE)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-bold active:scale-95 ${
              currentPage === PageView.MARKETPLACE 
                ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <ShoppingBag className="w-5 h-5 mr-3" />
            Marketplace
          </button>

          <button
            onClick={() => handleNavigate(PageView.LEARNING)}
            className={`w-full flex items-center px-4 py-3 rounded-xl transition-all font-bold active:scale-95 ${
              currentPage === PageView.LEARNING 
                ? 'bg-emerald-100 text-emerald-700 shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <GraduationCap className="w-5 h-5 mr-3" />
            Akademi
          </button>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center mb-4 px-2">
            <img 
              src={currentUser?.avatar} 
              alt="User" 
              className="w-10 h-10 rounded-full mr-3 border-2 border-emerald-100" 
            />
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-gray-900 truncate">{currentUser?.name}</p>
              <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 text-sm font-medium rounded-lg text-gray-600 bg-white hover:bg-gray-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" /> Keluar
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around p-2 z-30 pb-safe">
         <button 
           onClick={() => handleNavigate(PageView.DASHBOARD)}
           className={`p-2 rounded-lg flex flex-col items-center ${currentPage === PageView.DASHBOARD ? 'text-emerald-600' : 'text-gray-400'}`}
         >
           <LayoutDashboard className="w-6 h-6" />
           <span className="text-[10px] mt-1 font-bold">Kelas</span>
         </button>
         <button 
           onClick={() => handleNavigate(PageView.MARKETPLACE)}
           className={`p-2 rounded-lg flex flex-col items-center ${currentPage === PageView.MARKETPLACE ? 'text-emerald-600' : 'text-gray-400'}`}
         >
           <ShoppingBag className="w-6 h-6" />
           <span className="text-[10px] mt-1 font-bold">Produk</span>
         </button>
         <button 
           onClick={() => handleNavigate(PageView.LEARNING)}
           className={`p-2 rounded-lg flex flex-col items-center ${currentPage === PageView.LEARNING ? 'text-emerald-600' : 'text-gray-400'}`}
         >
           <GraduationCap className="w-6 h-6" />
           <span className="text-[10px] mt-1 font-bold">Belajar</span>
         </button>
         <button 
           onClick={handleLogout}
           className="p-2 rounded-lg flex flex-col items-center text-gray-400"
         >
           <LogOut className="w-6 h-6" />
           <span className="text-[10px] mt-1 font-bold">Keluar</span>
         </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
        <div className="max-w-6xl mx-auto">
          {/* Ubah prop Dashboard untuk menerima courses */}
          {currentPage === PageView.DASHBOARD && currentUser && (
            <Dashboard user={currentUser} courses={mockCourses} />
          )}
          
          {currentPage === PageView.MARKETPLACE && (
            <Marketplace 
              products={mockProducts} 
              onOpenAI={(p) => setSelectedProductForAI(p)} 
            />
          )}

          {currentPage === PageView.LEARNING && (
            <LearningCenter courses={mockCourses} />
          )}
        </div>
      </main>

      {/* Floating AI Chat */}
      <MentorChat />

      {/* AI Modal */}
      {selectedProductForAI && (
        <AICopywriterModal 
          product={selectedProductForAI} 
          onClose={() => setSelectedProductForAI(null)} 
        />
      )}
    </div>
  );
};

export default App;