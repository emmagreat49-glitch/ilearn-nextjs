// TEMPORARY MOCK DATA for dashboard UI.
// Replace each export with real Supabase queries when backend work starts.
// Numbers: 20+ = courses, 200+ = universities & colleges (do not mix).

export const mockUser = {
  name: 'MANAGER',
  isPremium: false,
}

export const mockStats = [
  { label: 'Hours Learned', value: '142' },
  { label: 'Courses', value: '3' },
  { label: 'Certificates', value: '2' },
  { label: 'Streak', value: '12 days' },
]

export const mockContinueLearning = {
  courseTitle: 'Data Science Mastery',
  category: 'Data Science',
  currentLesson: 33,
  totalLessons: 48,
  lessonTitle: 'Regression Models',
  progress: 65,
  minutesLeft: 45,
}

export const mockActiveCourses = [
  { title: 'Data Science Mastery', lessons: '32/48', progress: 65 },
  { title: 'Full Stack Web Dev', lessons: '18/56', progress: 32 },
  { title: 'AI & Machine Learning', lessons: '5/64', progress: 8 },
  { title: 'Cloud & DevOps', lessons: '0/40', progress: 0 },
]

export const mockUpNext = {
  when: 'Today · 6:00 PM',
  courseTitle: 'Data Science Mastery',
  lessonTitle: 'Lesson 34 — Classification Basics',
  minutes: 45,
}

// Minutes studied per day, Mon → Sun.
export const mockWeeklyMinutes = [45, 60, 30, 75, 50, 0, 90]
export const mockWeekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export const mockAchievements = [
  { title: '7 Day Streak', detail: 'Learned 7 days in a row' },
  { title: 'Quiz Master', detail: 'Scored 90%+ on 5 quizzes' },
  { title: 'First Course Started', detail: 'Began your first course' },
]
