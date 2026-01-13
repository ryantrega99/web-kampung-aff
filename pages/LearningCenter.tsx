import React, { useState } from 'react';
import { Course } from '../types';
import { Button } from '../components/Button';
import { PlayCircle, Lock, Star, Clock } from 'lucide-react';

interface LearningCenterProps {
  courses: Course[];
}

export const LearningCenter: React.FC<LearningCenterProps> = ({ courses }) => {
  const [filter, setFilter] = useState<'all' | 'free' | 'paid'>('all');

  const filteredCourses = courses.filter(course => {
    if (filter === 'all') return true;
    return course.type === filter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Akademi Kampung</h1>
          <p className="text-gray-600 mt-1">Tingkatkan skill jualanmu dengan materi dari para ahli.</p>
        </div>
        
        <div className="flex bg-emerald-100 p-1 rounded-full">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === 'all' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('free')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === 'free' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            Gratis
          </button>
          <button
            onClick={() => setFilter('paid')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              filter === 'paid' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            Premium
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="relative aspect-video bg-gray-200">
              <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                 <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-90 group-hover:scale-110 transition-transform duration-300">
                    <PlayCircle className="w-10 h-10" />
                 </div>
              </div>
              <div className="absolute top-2 right-2">
                {course.type === 'free' ? (
                   <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                     GRATIS
                   </span>
                ) : (
                   <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm flex items-center">
                     <Star className="w-3 h-3 mr-1 fill-white" /> PREMIUM
                   </span>
                )}
              </div>
            </div>
            
            <div className="p-5 flex flex-col h-full">
              <div className="flex items-center text-xs text-gray-500 mb-2 space-x-3">
                 <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {course.duration}</span>
                 <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                 <span className={`font-semibold ${
                    course.level === 'Pemula' ? 'text-green-600' : 
                    course.level === 'Menengah' ? 'text-orange-500' : 'text-red-500'
                 }`}>{course.level}</span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">{course.description}</p>
              
              <div className="pt-4 border-t border-gray-100 mt-auto">
                 <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                       <div className="w-6 h-6 rounded-full bg-gray-200 mr-2 overflow-hidden">
                          <img src={`https://ui-avatars.com/api/?name=${course.mentor}&background=random`} alt={course.mentor} />
                       </div>
                       <span className="text-xs font-medium text-gray-600">{course.mentor}</span>
                    </div>
                    {course.type === 'paid' && (
                       <span className="text-lg font-bold text-orange-600">
                          Rp {course.price.toLocaleString('id-ID')}
                       </span>
                    )}
                 </div>
                 
                 <Button 
                    variant={course.type === 'free' ? 'primary' : 'secondary'} 
                    className="w-full"
                    onClick={() => {}}
                 >
                    {course.type === 'free' ? 'Tonton Sekarang' : 'Beli Kelas'}
                 </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};