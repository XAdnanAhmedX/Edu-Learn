import { Link } from 'react-router';
import { BookOpen, Users, ClipboardCheck, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { mockCourses, mockAssignments } from '../../data/mockData';

export function TeacherDashboard() {
  const myCourses = mockCourses.filter((c) => c.instructorId === '2');
  const pendingSubmissions = mockAssignments.reduce(
    (sum, a) => sum + (a.submissions?.filter((s) => s.status === 'pending').length || 0),
    0
  );

  const stats = [
    { label: 'Active Courses', value: myCourses.length.toString(), icon: BookOpen, color: 'bg-green-500' },
    { label: 'Total Students', value: '3,390', icon: Users, color: 'bg-blue-500' },
    { label: 'Pending Reviews', value: pendingSubmissions.toString(), icon: ClipboardCheck, color: 'bg-orange-500' },
    { label: 'Avg. Rating', value: '4.8', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Welcome back, Sarah!</h1>
        <p className="text-gray-600">Here's what's happening with your courses</p>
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

      {/* My Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">My Courses</h2>
          <Link to="/teacher/courses">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {myCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-48 h-full object-cover"
                />
                <div className="flex-1 p-6">
                  <h3 className="text-lg mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{course.category}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <p className="text-gray-600">Students</p>
                      <p>{course.enrolled.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Rating</p>
                      <p>{course.rating} ⭐</p>
                    </div>
                  </div>

                  <Link to={`/teacher/course/${course.id}/content`}>
                    <Button className="w-full" size="sm">
                      Manage Course
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Pending Submissions */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Pending Submissions</h2>
          <Link to="/teacher/submissions">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>

        {pendingSubmissions > 0 ? (
          <div className="space-y-3">
            {mockAssignments[0].submissions?.map((submission) => (
              <div key={submission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="mb-1">{submission.studentName}</p>
                  <p className="text-sm text-gray-600">Build a Todo App - Advanced JavaScript</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Submitted</p>
                  <p className="text-sm">{new Date(submission.submittedAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No pending submissions</p>
        )}
      </Card>
    </div>
  );
}
