import { Link } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { mockCourses } from '../../data/mockData';
import { BookOpen, Clock, CheckCircle } from 'lucide-react';

export function MyCourses() {
  const enrolledCourses = mockCourses.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">My Courses</h1>
        <p className="text-gray-600">Continue your enrolled courses</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {enrolledCourses.map((course, index) => {
          const progress = [45, 78, 23, 90][index];
          const completed = progress === 100 || progress > 85;
          
          return (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-48 h-full object-cover"
                />
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary">{course.category}</Badge>
                    {completed && (
                      <Badge className="bg-green-500">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Completed
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-xl mb-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{course.instructor}</p>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.lessons.length || 12} lessons</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span>{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  <Link to={`/student/course/${course.id}`}>
                    <Button className="w-full">
                      {completed ? 'Review Course' : 'Continue Learning'}
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
