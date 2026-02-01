
export enum Level {
  Intro = 'التمهيدي',
  Qualifying = 'التأهيلي',
  Advanced = 'المتقدم'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lecture {
  id: string;
  title: string;
  videoUrl: string;
  summary: string;
  quiz: QuizQuestion[];
}

export interface Book {
  id: string;
  title: string;
  category: 'العقيدة' | 'الفقه' | 'الحديث' | 'التزكية' | 'الآداب' | 'السير';
  level: Level;
  lectures: Lecture[];
  description: string;
}

export interface UserProgress {
  completedLectures: string[]; // IDs of completed lectures
  completedBooks: string[];    // IDs of books where all lectures are done
  hasanat: number;
  streak: number;
  lastActive: string | null;
  prayers: { [date: string]: { [prayer: string]: boolean } };
  completedAdhkar: string[];
  lessonNotes: { [lectureId: string]: string }; // مكاتبات الطالب وفوائده
}

export interface UserProfile {
  name: string;
  dailyGoalHours: number;
  joinedDate: string;
  theme: 'light' | 'dark';
  fontFamily: 'Tajawal' | 'Amiri' | 'Noto Naskh Arabic';
  uiScale: number;
  accentColor: string;
}

export interface Dhikr {
  id: string;
  text: string;
  count: number;
  maxCount: number;
  description?: string;
}
