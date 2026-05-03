import { Link } from 'react-router';
import { BookOpen, Clock, Trophy, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { mockCourses } from '../../data/mockData';

export function StudentDashboard() {
  const enrolledCourses = mockCourses.slice(0, 3);

  const stats = [
    { label: 'Enrolled Courses', value: '3', icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Hours Learned', value: '42', icon: Clock, color: 'bg-green-500' },
    { label: 'Certificates', value: '1', icon: Trophy, color: 'bg-yellow-500' },
    { label: 'Current Streak', value: '7 days', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Welcome back, John!</h1>
        <p className="text-gray-600">Continue your learning journey</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-2xl mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </Card>
          );
        })}
      </div>

      {/* Continue Learning */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Continue Learning</h2>
          <Link to="/student/my-courses">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-blue-600 mb-2">{course.category}</div>
                <h3 className="text-lg mb-2">{course.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span>45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>

                <Link to={`/student/course/${course.id}`}>
                  <Button className="w-full">Continue</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <Card className="p-6">
        <h2 className="text-2xl mb-6">Upcoming Deadlines</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="mb-1">Build a Todo App</p>
              <p className="text-sm text-gray-600">Advanced JavaScript Programming</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-red-600">Due in 2 days</p>
              <p className="text-sm text-gray-500">April 15, 2026</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="mb-1">API Integration Project</p>
              <p className="text-sm text-gray-600">Advanced JavaScript Programming</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-orange-600">Due in 7 days</p>
              <p className="text-sm text-gray-500">April 20, 2026</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
