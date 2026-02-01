
import React, { useState, useEffect, useMemo } from 'react';
import { UserProgress, UserProfile, Book } from './types';
import CoursePath from './components/CoursePath';
import LessonView from './components/LessonView';
import WorshipHub from './components/WorshipHub';
import Analytics from './components/Analytics';
import SettingsView from './components/SettingsView';
import SerenityFX from './components/SerenityFX';

const INITIAL_PROGRESS: UserProgress = {
  completedLectures: [],
  completedBooks: [],
  hasanat: 0,
  streak: 0,
  lastActive: null,
  prayers: {},
  completedAdhkar: [],
  lessonNotes: {}
};

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'lesson' | 'worship' | 'stats' | 'settings'>('home');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const [profile, setProfile] = useState<UserProfile>({ 
    name: 'طالب علم', 
    dailyGoalHours: 1, 
    joinedDate: new Date().toISOString(),
    theme: 'light',
    fontFamily: 'Tajawal',
    uiScale: 1.0,
    accentColor: '#10b981' // Default Emerald
  });

  useEffect(() => {
    const savedProgress = localStorage.getItem('tadarruj_progress_v2');
    const savedProfile = localStorage.getItem('tadarruj_profile_v2');
    if (savedProgress) setProgress(JSON.parse(savedProgress));
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      setProfile(prev => ({
        ...prev,
        ...parsed,
        theme: parsed.theme || 'light',
        fontFamily: parsed.fontFamily || 'Tajawal',
        uiScale: parsed.uiScale || 1.0,
        accentColor: parsed.accentColor || '#10b981'
      }));
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem('tadarruj_progress_v2', JSON.stringify(progress));
      localStorage.setItem('tadarruj_profile_v2', JSON.stringify(profile));
    }, 1000);
    
    document.documentElement.style.fontSize = `${profile.uiScale * 16}px`;
    document.documentElement.style.setProperty('--accent-primary', profile.accentColor);
    
    return () => clearTimeout(timer);
  }, [progress, profile]);

  const updateProgress = (updates: Partial<UserProgress>) => {
    setProgress(prev => {
      const newProgress = { ...prev, ...updates };
      if (selectedBook) {
        const bookLecIds = selectedBook.lectures.map(l => l.id);
        const currentCompleted = new Set(newProgress.completedLectures);
        const allLecsDone = bookLecIds.every(id => currentCompleted.has(id));
        
        if (allLecsDone && !newProgress.completedBooks.includes(selectedBook.id)) {
          newProgress.completedBooks = [...newProgress.completedBooks, selectedBook.id];
          newProgress.hasanat += 1000;
        }
      }
      return newProgress;
    });
  };

  const isDark = profile.theme === 'dark';

  return (
    <div 
      className={`min-h-screen transition-all duration-700 ${isDark ? 'bg-slate-950 text-slate-100' : 'sky-bg text-slate-900'} font-sans relative`}
      style={{ fontFamily: profile.fontFamily }}
    >
      <SerenityFX />
      
      <nav className={`${isDark ? 'bg-slate-900/90 border-slate-800 shadow-emerald-900/20' : 'bg-white/70 border-white/50 shadow-2xl shadow-sky-900/10'} fixed bottom-6 left-1/2 -translate-x-1/2 backdrop-blur-xl border-2 rounded-[2.5rem] p-4 z-50 flex gap-4 md:gap-12 items-center transition-all duration-300`}>
        <button onClick={() => {setView('home'); setSelectedBook(null);}} className={`flex flex-col items-center gap-1 transition-all ${view === 'home' ? 'scale-125' : 'text-slate-400 opacity-60 hover:opacity-100'}`} style={{ color: view === 'home' ? profile.accentColor : undefined }}>
          <div className="text-2xl">🏠</div>
          <span className="text-[10px] font-black uppercase tracking-widest">الرئيسية</span>
        </button>
        <button onClick={() => {setView('worship'); setSelectedBook(null);}} className={`flex flex-col items-center gap-1 transition-all ${view === 'worship' ? 'scale-125' : 'text-slate-400 opacity-60 hover:opacity-100'}`} style={{ color: view === 'worship' ? profile.accentColor : undefined }}>
          <div className="text-2xl">🕌</div>
          <span className="text-[10px] font-black uppercase tracking-widest">أنا مسلم</span>
        </button>
        <button onClick={() => {setView('stats'); setSelectedBook(null);}} className={`flex flex-col items-center gap-1 transition-all ${view === 'stats' ? 'scale-125' : 'text-slate-400 opacity-60 hover:opacity-100'}`} style={{ color: view === 'stats' ? profile.accentColor : undefined }}>
          <div className="text-2xl">📊</div>
          <span className="text-[10px] font-black uppercase tracking-widest">إحصائيات</span>
        </button>
        <button onClick={() => {setView('settings'); setSelectedBook(null);}} className={`flex flex-col items-center gap-1 transition-all ${view === 'settings' ? 'scale-125' : 'text-slate-400 opacity-60 hover:opacity-100'}`} style={{ color: view === 'settings' ? profile.accentColor : undefined }}>
          <div className="text-2xl">⚙️</div>
          <span className="text-[10px] font-black uppercase tracking-widest">إعدادات</span>
        </button>
      </nav>

      <main className="pb-40 pt-16 relative">
        {view === 'home' && <CoursePath isDark={isDark} progress={progress} onUpdateProgress={updateProgress} onSelectBook={(b) => {setSelectedBook(b); setView('lesson');}} />}
        {view === 'lesson' && selectedBook && <LessonView isDark={isDark} book={selectedBook} progress={progress} onUpdateProgress={updateProgress} onBack={() => setView('home')} />}
        {view === 'worship' && <WorshipHub isDark={isDark} progress={progress} onUpdateProgress={updateProgress} />}
        {view === 'stats' && <Analytics isDark={isDark} progress={progress} />}
        {view === 'settings' && <SettingsView profile={profile} onUpdateProfile={(p) => setProfile(prev => ({...prev, ...p}))} />}
      </main>

      <div className="fixed top-6 left-6 flex items-center gap-3 z-50">
        <div className={`${isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/70 border-white/50 shadow-xl shadow-sky-900/10'} backdrop-blur-md rounded-2xl px-5 py-3 flex items-center gap-3 border-2`}>
          <span className="text-2xl">💎</span>
          <span className="font-black text-amber-600 text-lg">{progress.hasanat.toLocaleString()}</span>
        </div>
      </div>

      <div className="fixed top-6 right-6 flex items-center gap-3 z-50">
        <div className={`${isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-white/70 border-white/50 shadow-xl shadow-sky-900/10'} backdrop-blur-md rounded-2xl px-5 py-3 flex items-center gap-3 border-2`}>
          <div className="text-left">
            <span className="text-xs font-black block uppercase opacity-60" style={{ color: profile.accentColor }}>طالب العلم</span>
            <span className={`text-sm font-black ${isDark ? 'text-slate-100' : ''}`} style={{ color: isDark ? undefined : profile.accentColor }}>{profile.name}</span>
          </div>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black shadow-lg" style={{ backgroundColor: profile.accentColor }}>
             {progress.streak}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
