import { Link } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { mockCourses } from '../../data/mockData';
import { Users, Star, Settings, Plus } from 'lucide-react';

export function TeacherCourses() {
  const myCourses = mockCourses.filter((c) => c.instructorId === '2');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">My Courses</h1>
          <p className="text-gray-600">Manage your course content and settings</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Request New Course
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {myCourses.map((course) => (
          <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <Badge variant="secondary">{course.category}</Badge>
                <Badge className="bg-green-500">{course.status}</Badge>
              </div>
              
              <h3 className="text-xl mb-2">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {course.description}
              </p>

              <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                <div>
                  <p className="text-gray-600">Students</p>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.enrolled.toLocaleString()}</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600">Rating</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-600">Lessons</p>
                  <span>{course.lessons.length || 8}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Link to={`/teacher/course/${course.id}/content`} className="flex-1">
                  <Button className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
