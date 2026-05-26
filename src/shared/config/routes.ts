export const ROUTES = {
  HOME: '/',
  CATALOG: '/catalog',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  PROFILE_COURSES: '/profile/courses',
  NOTES: '/notes',
  COURSE_DETAIL: (id: string) => `/courses/${id}`,
  LESSON: (courseId: string, lessonId: string) => `/learn/${courseId}/${lessonId}`,
  UI_DEMO: '/__ui',
} as const;
