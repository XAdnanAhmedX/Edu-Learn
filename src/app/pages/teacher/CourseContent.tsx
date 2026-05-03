import { useParams, Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { mockCourses } from '../../data/mockData';
import {
  Upload,
  Plus,
  FileText,
  Video,
  ClipboardList,
  ArrowLeft,
  Edit,
  Trash2,
} from 'lucide-react';

export function CourseContent() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find((c) => c.id === courseId);
  const [showUploadForm, setShowUploadForm] = useState(false);

  if (!course) {
    return <div>Course not found</div>;
  }

  return (
    <div className="space-y-6">
      <Link to="/teacher/courses">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Courses
        </Button>
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl mb-2">{course.title}</h1>
          <p className="text-gray-600">{course.category} • {course.enrolled.toLocaleString()} students</p>
        </div>
        <Button variant="outline">
          <Edit className="w-4 h-4 mr-2" />
          Edit Course
        </Button>
      </div>

      <Tabs defaultValue="lessons">
        <TabsList>
          <TabsTrigger value="lessons">Lessons</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Course Content</h2>
              <Button onClick={() => setShowUploadForm(!showUploadForm)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Lesson
              </Button>
            </div>

            {showUploadForm && (
              <Card className="p-6 mb-6 bg-gray-50">
                <h3 className="text-lg mb-4">Upload New Lesson</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm mb-2 block">Lesson Title</label>
                    <Input placeholder="Enter lesson title" />
                  </div>
                  <div>
                    <label className="text-sm mb-2 block">Content Type</label>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1">
                        <Video className="w-4 h-4 mr-2" />
                        Video
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <FileText className="w-4 h-4 mr-2" />
                        PDF
                      </Button>
                    </div>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">Drop files here or click to upload</p>
                    <p className="text-sm text-gray-500">Supported formats: MP4, MOV, PDF (Max 500MB)</p>
                  </div>
                  <div className="flex gap-2">
                    <Button>Upload Lesson</Button>
                    <Button variant="outline" onClick={() => setShowUploadForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            <div className="space-y-3">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      {lesson.type === 'video' ? (
                        <Video className="w-5 h-5 text-blue-600" />
                      ) : (
                        <FileText className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="mb-1">{lesson.title}</p>
                      <p className="text-sm text-gray-600">{lesson.duration}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              ))}
              {course.lessons.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No lessons yet. Click "Add Lesson" to get started.
                </div>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="quizzes" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Quizzes</h2>
              <Button onClick={() => navigate(`/teacher/course/${courseId}/quiz/new`)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Quiz
              </Button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <ClipboardList className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="mb-1">JavaScript Fundamentals Quiz</p>
                    <p className="text-sm text-gray-600">3 questions • 30 minutes</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl">Assignments</h2>
              <Button onClick={() => navigate(`/teacher/course/${courseId}/assignment/new`)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Assignment
              </Button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="mb-1">Build a Todo App</p>
                    <p className="text-sm text-gray-600">Due: April 15, 2026 • 1 submission</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
