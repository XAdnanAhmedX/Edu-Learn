export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  instructorId: string;
  thumbnail: string;
  duration: string;
  level: string;
  enrolled: number;
  rating: number;
  status: 'active' | 'pending' | 'draft';
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  type: 'video' | 'pdf' | 'text';
  duration: string;
  url?: string;
  content?: string;
  order: number;
  completed?: boolean;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  duration: number; // in minutes
  passingScore: number;
  attempts: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
  submissions?: Submission[];
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  fileUrl?: string;
  content: string;
  score?: number;
  feedback?: string;
  status: 'pending' | 'graded';
}

export interface Certificate {
  id: string;
  courseId: string;
  studentId: string;
  studentName: string;
  courseName: string;
  completedAt: string;
  certificateUrl: string;
}

export interface InstructorRequest {
  id: string;
  name: string;
  email: string;
  bio: string;
  qualifications: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  courseCount: number;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'student',
  },
  {
    id: '2',
    name: 'Sarah Smith',
    email: 'sarah@example.com',
    role: 'teacher',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
  },
];

// Mock Categories
export const mockCategories: Category[] = [
  { id: '1', name: 'Programming', icon: 'Code', courseCount: 45 },
  { id: '2', name: 'Business', icon: 'Briefcase', courseCount: 32 },
  { id: '3', name: 'Data Science', icon: 'BarChart', courseCount: 28 },
  { id: '4', name: 'Design', icon: 'Palette', courseCount: 38 },
  { id: '5', name: 'Marketing', icon: 'TrendingUp', courseCount: 25 },
  { id: '6', name: 'Languages', icon: 'Languages', courseCount: 18 },
];

// Mock Courses
export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced JavaScript Programming',
    description: 'Master modern JavaScript including ES6+, async programming, and advanced patterns.',
    category: 'Programming',
    instructor: 'Sarah Smith',
    instructorId: '2',
    thumbnail: 'https://images.unsplash.com/photo-1675495277087-10598bf7bcd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBsYXB0b3B8ZW58MXx8fHwxNzc0OTI1NzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '12 hours',
    level: 'Advanced',
    enrolled: 1234,
    rating: 4.8,
    status: 'active',
    lessons: [
      {
        id: 'l1',
        courseId: '1',
        title: 'Introduction to ES6+',
        type: 'video',
        duration: '45 min',
        url: 'https://example.com/video1',
        order: 1,
      },
      {
        id: 'l2',
        courseId: '1',
        title: 'Promises and Async/Await',
        type: 'video',
        duration: '60 min',
        url: 'https://example.com/video2',
        order: 2,
      },
      {
        id: 'l3',
        courseId: '1',
        title: 'Advanced Design Patterns',
        type: 'pdf',
        duration: '30 min',
        url: 'https://example.com/pdf1',
        order: 3,
      },
    ],
  },
  {
    id: '2',
    title: 'Business Strategy Fundamentals',
    description: 'Learn core business strategy concepts and frameworks used by top consultants.',
    category: 'Business',
    instructor: 'Michael Johnson',
    instructorId: '4',
    thumbnail: 'https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0ODc4MDM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '8 hours',
    level: 'Intermediate',
    enrolled: 892,
    rating: 4.6,
    status: 'active',
    lessons: [
      {
        id: 'l4',
        courseId: '2',
        title: 'Strategic Analysis Framework',
        type: 'video',
        duration: '50 min',
        order: 1,
      },
      {
        id: 'l5',
        courseId: '2',
        title: 'Competitive Advantage',
        type: 'video',
        duration: '45 min',
        order: 2,
      },
    ],
  },
  {
    id: '3',
    title: 'Data Science with Python',
    description: 'Complete guide to data science, machine learning, and statistical analysis with Python.',
    category: 'Data Science',
    instructor: 'Sarah Smith',
    instructorId: '2',
    thumbnail: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzQ5NTY2OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '20 hours',
    level: 'Intermediate',
    enrolled: 2156,
    rating: 4.9,
    status: 'active',
    lessons: [],
  },
  {
    id: '4',
    title: 'UI/UX Design Masterclass',
    description: 'Learn professional UI/UX design principles and create stunning user experiences.',
    category: 'Design',
    instructor: 'Emily Chen',
    instructorId: '5',
    thumbnail: 'https://images.unsplash.com/photo-1532623034127-3d92b01fb3c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzQ5MjcwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '15 hours',
    level: 'Beginner',
    enrolled: 1567,
    rating: 4.7,
    status: 'active',
    lessons: [],
  },
  {
    id: '5',
    title: 'Digital Marketing Strategy',
    description: 'Master digital marketing channels, SEO, social media, and analytics.',
    category: 'Marketing',
    instructor: 'David Brown',
    instructorId: '6',
    thumbnail: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc29jaWFsJTIwbWVkaWF8ZW58MXx8fHwxNzc0ODUyNzUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '10 hours',
    level: 'Intermediate',
    enrolled: 1098,
    rating: 4.5,
    status: 'active',
    lessons: [],
  },
  {
    id: '6',
    title: 'Spanish for Beginners',
    description: 'Start your journey to fluency with comprehensive Spanish language training.',
    category: 'Languages',
    instructor: 'Maria Garcia',
    instructorId: '7',
    thumbnail: 'https://images.unsplash.com/photo-1565022536102-f7645c84354a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGxlYXJuaW5nJTIwYm9va3N8ZW58MXx8fHwxNzc0ODUzNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '25 hours',
    level: 'Beginner',
    enrolled: 876,
    rating: 4.8,
    status: 'active',
    lessons: [],
  },
];

// Mock Quizzes
export const mockQuizzes: Quiz[] = [
  {
    id: 'q1',
    courseId: '1',
    title: 'JavaScript Fundamentals Quiz',
    description: 'Test your knowledge of JavaScript basics',
    duration: 30,
    passingScore: 70,
    attempts: 3,
    questions: [
      {
        id: 'q1-1',
        question: 'What is the output of: typeof null?',
        options: ['null', 'object', 'undefined', 'number'],
        correctAnswer: 1,
        points: 10,
      },
      {
        id: 'q1-2',
        question: 'Which method is used to add elements to the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correctAnswer: 0,
        points: 10,
      },
      {
        id: 'q1-3',
        question: 'What does "async/await" help with in JavaScript?',
        options: [
          'Styling',
          'Handling asynchronous operations',
          'Type checking',
          'Memory management',
        ],
        correctAnswer: 1,
        points: 10,
      },
    ],
  },
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: 'a1',
    courseId: '1',
    title: 'Build a Todo App',
    description: 'Create a fully functional todo application using vanilla JavaScript with localStorage persistence.',
    dueDate: '2026-04-15',
    maxScore: 100,
    submissions: [
      {
        id: 's1',
        assignmentId: 'a1',
        studentId: '1',
        studentName: 'John Doe',
        submittedAt: '2026-03-28',
        content: 'Here is my todo app implementation...',
        fileUrl: 'https://example.com/submissions/todo-app.zip',
        status: 'pending',
      },
    ],
  },
  {
    id: 'a2',
    courseId: '1',
    title: 'API Integration Project',
    description: 'Fetch data from a public API and display it in a responsive interface.',
    dueDate: '2026-04-20',
    maxScore: 100,
  },
];

// Mock Instructor Requests
export const mockInstructorRequests: InstructorRequest[] = [
  {
    id: 'ir1',
    name: 'Alex Thompson',
    email: 'alex.t@example.com',
    bio: 'Software engineer with 10 years of experience in web development',
    qualifications: 'BS Computer Science, AWS Certified Solutions Architect',
    status: 'pending',
    appliedAt: '2026-03-25',
  },
  {
    id: 'ir2',
    name: 'Lisa Wang',
    email: 'lisa.w@example.com',
    bio: 'Data scientist specializing in machine learning and AI',
    qualifications: 'PhD in Data Science, Published researcher',
    status: 'pending',
    appliedAt: '2026-03-26',
  },
];

// Mock Certificates
export const mockCertificates: Certificate[] = [
  {
    id: 'c1',
    courseId: '2',
    studentId: '1',
    studentName: 'John Doe',
    courseName: 'Business Strategy Fundamentals',
    completedAt: '2026-03-20',
    certificateUrl: 'https://example.com/certificates/c1.pdf',
  },
];
