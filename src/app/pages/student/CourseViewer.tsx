import { useParams, Link } from 'react-router';
import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { mockCourses } from '../../data/mockData';
import {
  PlayCircle,
  FileText,
  CheckCircle,
  Lock,
  ClipboardList,
  ArrowLeft,
} from 'lucide-react';
import { cn } from '../../components/ui/utils';

export function CourseViewer() {
  const { courseId } = useParams();
  const course = mockCourses.find((c) => c.id === courseId);
  const [selectedLesson, setSelectedLesson] = useState(course?.lessons[0]);

  if (!course) {
    return <div>Course not found</div>;
  }

  const allLessons = [
    ...course.lessons,
    { id: 'q1', title: 'JavaScript Fundamentals Quiz', type: 'quiz' as const, duration: '30 min', order: 4 },
    { id: 'a1', title: 'Build a Todo App', type: 'assignment' as const, duration: '2 hours', order: 5 },
  ];

  return (
    <div className="space-y-6">
      <Link to="/student/my-courses">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to My Courses
        </Button>
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Video/Content Player */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            <div className="bg-gray-900 aspect-video flex items-center justify-center">
              <div className="text-center text-white">
                <PlayCircle className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Video Player Placeholder</p>
                <p className="text-sm text-gray-400 mt-2">
                  {selectedLesson?.title || 'Select a lesson to start'}
                </p>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl mb-2">{selectedLesson?.title}</h2>
              <p className="text-gray-600 mb-4">
                This is where the lesson content would be displayed. Video lessons would show
                a video player, PDF lessons would show a document viewer.
              </p>
              <div className="flex gap-2">
                <Button>Mark as Complete</Button>
                <Button variant="outline">Take Notes</Button>
              </div>
            </div>
          </Card>

          {/* Course Info */}
          <Card className="p-6">
            <h3 className="text-xl mb-4">About this Course</h3>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Instructor</p>
                <p>{course.instructor}</p>
              </div>
              <div>
                <p className="text-gray-600">Level</p>
                <p>{course.level}</p>
              </div>
              <div>
                <p className="text-gray-600">Duration</p>
                <p>{course.duration}</p>
              </div>
              <div>
                <p className="text-gray-600">Students</p>
                <p>{course.enrolled.toLocaleString()}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Lesson List Sidebar */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg mb-4">Course Progress</h3>
            <div className="mb-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Completed</span>
                <span>2 of {allLessons.length}</span>
              </div>
              <Progress value={(2 / allLessons.length) * 100} className="h-2" />
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg mb-4">Course Content</h3>
            <div className="space-y-2">
              {allLessons.map((lesson, index) => {
                const isCompleted = index < 2;
                const isCurrent = selectedLesson?.id === lesson.id;
                const isLocked = index > 3;

                let Icon = PlayCircle;
                if (lesson.type === 'pdf') Icon = FileText;
                if (lesson.type === 'quiz') Icon = ClipboardList;
                if (lesson.type === 'assignment') Icon = FileText;

                return (
                  <button
                    key={lesson.id}
                    onClick={() => !isLocked && setSelectedLesson(lesson)}
                    disabled={isLocked}
                    className={cn(
                      'w-full text-left p-3 rounded-lg border transition-colors',
                      isCurrent && 'border-blue-500 bg-blue-50',
                      !isCurrent && !isLocked && 'hover:bg-gray-50',
                      isLocked && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'mt-0.5',
                        isCompleted && 'text-green-500',
                        isCurrent && 'text-blue-500'
                      )}>
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : isLocked ? (
                          <Lock className="w-5 h-5" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm mb-1">{lesson.title}</p>
                        <p className="text-xs text-gray-600">{lesson.duration}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
