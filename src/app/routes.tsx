import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { StudentLayout } from './layouts/StudentLayout';
import { TeacherLayout } from './layouts/TeacherLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Signup } from './pages/auth/Signup';

// Student Pages
import { StudentDashboard } from './pages/student/Dashboard';
import { CourseCatalog } from './pages/student/CourseCatalog';
import { MyCourses } from './pages/student/MyCourses';
import { CourseViewer } from './pages/student/CourseViewer';
import { QuizPage } from './pages/student/QuizPage';
import { MyAssignments } from './pages/student/MyAssignments';
import { MyCertificates } from './pages/student/MyCertificates';

// Teacher Pages
import { TeacherDashboard } from './pages/teacher/Dashboard';
import { TeacherCourses } from './pages/teacher/Courses';
import { CourseContent } from './pages/teacher/CourseContent';
import { CreateQuiz } from './pages/teacher/CreateQuiz';
import { CreateAssignment } from './pages/teacher/CreateAssignment';
import { GradeSubmissions } from './pages/teacher/GradeSubmissions';

// Admin Pages
import { AdminDashboard } from './pages/admin/Dashboard';
import { ManageCourses } from './pages/admin/ManageCourses';
import { ManageInstructors } from './pages/admin/ManageInstructors';
import { ManageCategories } from './pages/admin/ManageCategories';
import { GenerateCertificates } from './pages/admin/GenerateCertificates';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: Signup,
  },
  {
    path: '/student',
    Component: StudentLayout,
    children: [
      { index: true, Component: StudentDashboard },
      { path: 'catalog', Component: CourseCatalog },
      { path: 'my-courses', Component: MyCourses },
      { path: 'course/:courseId', Component: CourseViewer },
      { path: 'quiz/:quizId', Component: QuizPage },
      { path: 'assignments', Component: MyAssignments },
      { path: 'certificates', Component: MyCertificates },
    ],
  },
  {
    path: '/teacher',
    Component: TeacherLayout,
    children: [
      { index: true, Component: TeacherDashboard },
      { path: 'courses', Component: TeacherCourses },
      { path: 'course/:courseId/content', Component: CourseContent },
      { path: 'course/:courseId/quiz/new', Component: CreateQuiz },
      { path: 'course/:courseId/assignment/new', Component: CreateAssignment },
      { path: 'submissions', Component: GradeSubmissions },
    ],
  },
  {
    path: '/admin',
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: 'courses', Component: ManageCourses },
      { path: 'instructors', Component: ManageInstructors },
      { path: 'categories', Component: ManageCategories },
      { path: 'certificates', Component: GenerateCertificates },
    ],
  },
]);
