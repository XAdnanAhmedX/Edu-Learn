import { useNavigate } from 'react-router';
import { GraduationCap, BookOpen, Users, Award, LogIn, UserPlus, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function RootLayout() {
  const navigate = useNavigate();

  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Courses',
      description: 'Access a wide range of courses across multiple disciplines',
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals and experienced educators',
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Earn recognized certificates upon course completion',
    },
  ];

  const benefits = [
    'Interactive video lessons and course materials',
    'Real-time progress tracking and analytics',
    'Quizzes and assignments with instant feedback',
    'Flexible learning at your own pace',
    'Community of learners and instructors',
    'Mobile-friendly responsive design',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              LearnHub LMS
            </span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/login')}>
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" onClick={() => navigate('/signup')}>
              <UserPlus className="w-4 h-4 mr-2" />
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Transform Your Learning Journey
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A premium Learning Management System designed for students, teachers, and administrators.
            Learn, teach, and manage courses all in one place.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" onClick={() => navigate('/signup')}>
              <UserPlus className="w-5 h-5 mr-2" />
              Create Free Account
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
              <LogIn className="w-5 h-5 mr-2" />
              Sign In
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-12 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose LearnHub?</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <Card className="p-6 border-2 border-blue-200 bg-blue-50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-blue-500 p-2 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">For Students</h3>
                </div>
                <p className="text-gray-600 text-sm">Enroll in courses, track progress, complete assignments, and earn certificates</p>
              </Card>
              <Card className="p-6 border-2 border-green-200 bg-green-50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-green-500 p-2 rounded-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">For Teachers</h3>
                </div>
                <p className="text-gray-600 text-sm">Create engaging content, manage courses, grade submissions, and mentor students</p>
              </Card>
              <Card className="p-6 border-2 border-purple-200 bg-purple-50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-purple-500 p-2 rounded-lg">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">For Admins</h3>
                </div>
                <p className="text-gray-600 text-sm">Manage the entire platform, approve instructors, and oversee all operations</p>
              </Card>
            </div>
          </div>
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 mb-8">Join thousands of learners and educators already on LearnHub</p>
          <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" onClick={() => navigate('/signup')}>
            <UserPlus className="w-5 h-5 mr-2" />
            Sign Up Now
          </Button>
        </div>
      </section>

      <footer className="bg-white border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-gray-600">
          <p>&copy; 2026 LearnHub LMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
