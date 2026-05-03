import { BookOpen, Users, FolderTree, Award } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { mockCourses, mockInstructorRequests, mockCertificates, mockCategories } from '../../data/mockData';

export function AdminDashboard() {
  const stats = [
    {
      label: 'Total Courses',
      value: mockCourses.length.toString(),
      icon: BookOpen,
      color: 'bg-blue-500',
      subtext: '2 pending approval',
    },
    {
      label: 'Instructors',
      value: '12',
      icon: Users,
      color: 'bg-green-500',
      subtext: `${mockInstructorRequests.filter((r) => r.status === 'pending').length} pending`,
    },
    {
      label: 'Categories',
      value: mockCategories.length.toString(),
      icon: FolderTree,
      color: 'bg-purple-500',
      subtext: 'Active categories',
    },
    {
      label: 'Certificates',
      value: '145',
      icon: Award,
      color: 'bg-yellow-500',
      subtext: 'Issued this month',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Manage your learning platform</p>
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
              <p className="text-sm mb-1">{stat.label}</p>
              <p className="text-xs text-gray-500">{stat.subtext}</p>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl mb-4">Recent Course Enrollments</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <p className="text-sm">Advanced JavaScript Programming</p>
                  <p className="text-xs text-gray-600">45 new enrollments</p>
                </div>
                <p className="text-xs text-gray-500">Today</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl mb-4">Platform Statistics</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Active Students</span>
                <span>8,245</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Course Completion Rate</span>
                <span>68%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '68%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Student Satisfaction</span>
                <span>92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Pending Actions */}
      <Card className="p-6">
        <h2 className="text-xl mb-4">Pending Actions</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <div>
              <p>2 Instructor applications awaiting approval</p>
              <p className="text-sm text-gray-600">Review and approve new instructors</p>
            </div>
            <span className="text-xs text-orange-600 font-medium">Action Required</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div>
              <p>3 Courses pending review</p>
              <p className="text-sm text-gray-600">Review course content before publishing</p>
            </div>
            <span className="text-xs text-blue-600 font-medium">Review Needed</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
