import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { mockCourses } from '../../data/mockData';
import { Award, Download, Send, Search, Edit } from 'lucide-react';

export function GenerateCertificates() {
  const completedStudents = [
    {
      id: '1',
      name: 'John Doe',
      course: 'Business Strategy Fundamentals',
      completedDate: '2026-03-20',
      hasCertificate: true,
    },
    {
      id: '2',
      name: 'Jane Smith',
      course: 'Advanced JavaScript Programming',
      completedDate: '2026-03-28',
      hasCertificate: false,
    },
    {
      id: '3',
      name: 'Mike Johnson',
      course: 'UI/UX Design Masterclass',
      completedDate: '2026-03-25',
      hasCertificate: false,
    },
    {
      id: '4',
      name: 'Sarah Williams',
      course: 'Data Science with Python',
      completedDate: '2026-03-22',
      hasCertificate: true,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Certificate Management</h1>
        <p className="text-gray-600">Generate and manage course completion certificates</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className="p-6">
          <p className="text-2xl mb-1">145</p>
          <p className="text-sm text-gray-600">Total Certificates</p>
        </Card>
        <Card className="p-6">
          <p className="text-2xl mb-1">23</p>
          <p className="text-sm text-gray-600">Pending Generation</p>
        </Card>
        <Card className="p-6">
          <p className="text-2xl mb-1">112</p>
          <p className="text-sm text-gray-600">Issued This Month</p>
        </Card>
        <Card className="p-6">
          <p className="text-2xl mb-1">98%</p>
          <p className="text-sm text-gray-600">Delivery Rate</p>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card className="p-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input placeholder="Search by student name or course..." className="pl-10" />
          </div>
          <select className="border border-gray-300 rounded-lg px-4 py-2">
            <option>All Courses</option>
            {mockCourses.slice(0, 3).map((course) => (
              <option key={course.id}>{course.title}</option>
            ))}
          </select>
          <Button>Search</Button>
        </div>
      </Card>

      {/* Certificate List */}
      <Card className="p-6">
        <h2 className="text-xl mb-6">Course Completions</h2>
        <div className="space-y-3">
          {completedStudents.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <p>{student.name}</p>
                  {student.hasCertificate ? (
                    <Badge className="bg-green-500">Certificate Issued</Badge>
                  ) : (
                    <Badge className="bg-orange-500">Pending</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">{student.course}</p>
                <p className="text-xs text-gray-500">
                  Completed: {new Date(student.completedDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                {student.hasCertificate ? (
                  <>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send className="w-4 h-4 mr-2" />
                      Resend
                    </Button>
                  </>
                ) : (
                  <Button size="sm">
                    <Award className="w-4 h-4 mr-2" />
                    Generate Certificate
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Certificate Template */}
      <Card className="p-6">
        <h2 className="text-xl mb-6">Certificate Preview</h2>
        <div className="border-2 border-gray-300 rounded-lg p-12 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="text-center">
            <Award className="w-16 h-16 text-blue-600 mx-auto mb-6" />
            <h3 className="text-3xl mb-4">Certificate of Completion</h3>
            <p className="text-xl mb-6">This certifies that</p>
            <p className="text-3xl mb-6">[Student Name]</p>
            <p className="text-xl mb-6">has successfully completed</p>
            <p className="text-2xl mb-8">[Course Name]</p>
            <div className="flex justify-center gap-12 text-sm text-gray-600">
              <div>
                <p className="mb-2">Completion Date</p>
                <p>[Date]</p>
              </div>
              <div>
                <p className="mb-2">Certificate ID</p>
                <p>[ID]</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit Template
          </Button>
          <Button variant="outline">Preview</Button>
        </div>
      </Card>

      {/* Bulk Actions */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg mb-3">Bulk Certificate Generation</h3>
        <p className="text-sm text-gray-700 mb-4">
          Generate certificates for all students who have completed courses but haven't received
          their certificates yet.
        </p>
        <Button>
          <Award className="w-4 h-4 mr-2" />
          Generate All Pending Certificates
        </Button>
      </Card>
    </div>
  );
}
