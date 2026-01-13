import React from 'react';
import { User, Course } from '../types';
import { Button } from '../components/Button';
import { PlayCircle, Clock, Star, BookOpen, ChevronRight } from 'lucide-react';

interface DashboardProps {
  user: User;
  courses: Course[];
}

export const Dashboard: React.FC<DashboardProps> = ({ user, courses }) => {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Halo, {user.name} 👋</h1>
          <p className="text-emerald-100 text-lg max-w-2xl">
            Siap upgrade skill hari ini? Pilih kelas terbaik untuk meningkatkan penghasilanmu.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
           <BookOpen className="w-64 h-64" />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-2xl font-bold text-gray-900">Katalog E-Course Terbaru</h2>
           <Button variant="outline" size="sm" className="hidden sm:flex">
              Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
           </Button>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <div key={course.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gray-200">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                   {course.type === 'free' ? (
                      <span className="bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                        GRATIS
                      </span>
                   ) : (
                      <span className="bg-orange-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm flex items-center">
                        <Star className="w-3 h-3 mr-1 fill-white" /> PREMIUM
                      </span>
                   )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center text-xs text-gray-500 mb-3 space-x-3">
                   <div className="flex items-center bg-gray-50 px-2 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-emerald-600" /> 
                      {course.duration}
                   </div>
                   <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                   <span className={`font-bold px-2 py-1 rounded-lg ${
                      course.level === 'Pemula' ? 'bg-green-50 text-green-700' : 
                      course.level === 'Menengah' ? 'bg-orange-50 text-orange-700' : 'bg-red-50 text-red-700'
                   }`}>{course.level}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{course.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-6">{course.description}</p>
                
                {/* Footer: Mentor & Price */}
                <div className="mt-auto pt-6 border-t border-gray-50">
                   <div className="flex items-center justify-between items-end">
                      <div className="flex flex-col">
                         <span className="text-xs text-gray-400 font-medium mb-1">Mentor</span>
                         <div className="flex items-center">
                            <div className="w-6 h-6 rounded-full bg-gray-200 mr-2 overflow-hidden border border-white shadow-sm">
                                <img src={`https://ui-avatars.com/api/?name=${course.mentor}&background=random`} alt={course.mentor} />
                            </div>
                            <span className="text-xs font-bold text-gray-700">{course.mentor}</span>
                         </div>
                      </div>

                      <div className="text-right">
                         <span className="text-xs text-gray-400 font-medium block mb-1">Harga</span>
                         {course.type === 'free' ? (
                            <span className="text-2xl font-bold text-emerald-600">Rp 0</span>
                         ) : (
                            <span className="text-2xl font-bold text-orange-600">
                               Rp {(course.price / 1000).toLocaleString('id-ID')}k
                            </span>
                         )}
                      </div>
                   </div>
                   
                   <div className="mt-4">
                     <Button 
                        variant={course.type === 'free' ? 'primary' : 'secondary'} 
                        className="w-full justify-between group"
                        onClick={() => {}}
                     >
                        {course.type === 'free' ? 'Akses Sekarang' : 'Beli Kelas'}
                        <div className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
                           <PlayCircle className="w-4 h-4" />
                        </div>
                     </Button>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};