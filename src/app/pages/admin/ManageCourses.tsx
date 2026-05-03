import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { mockCourses, mockCategories } from '../../data/mockData';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';

export function ManageCourses() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  
  const activeCourses = mockCourses.filter((c) => c.status === 'active');
  const pendingCourses = mockCourses.filter((c) => c.status === 'pending');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Manage Courses</h1>
          <p className="text-gray-600">Create and manage platform courses</p>
        </div>
        <Button onClick={() => setShowCreateForm(!showCreateForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Course
        </Button>
      </div>

      {showCreateForm && (
        <Card className="p-6">
          <h2 className="text-xl mb-6">Create New Course</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm mb-2 block">Course Title</label>
                <Input placeholder="e.g., Introduction to Python" />
              </div>
              <div>
                <label className="text-sm mb-2 block">Category</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Select category</option>
                  {mockCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm mb-2 block">Description</label>
              <Textarea placeholder="Describe the course content and objectives" rows={4} />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm mb-2 block">Level</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
              <div>
                <label className="text-sm mb-2 block">Duration</label>
                <Input placeholder="e.g., 10 hours" />
              </div>
              <div>
                <label className="text-sm mb-2 block">Instructor</label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>Select instructor</option>
                  <option>Sarah Smith</option>
                  <option>Michael Johnson</option>
                  <option>Emily Chen</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm mb-2 block">Course Thumbnail</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <p className="text-gray-600 mb-2">Drop image here or click to upload</p>
                <p className="text-sm text-gray-500">Recommended: 1200x630px</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button>Create Course</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input placeholder="Search courses..." className="pl-10" />
        </div>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active ({activeCourses.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingCourses.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeCourses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="flex gap-6">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-48 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                    </div>
                    <Badge className="bg-green-500">{course.status}</Badge>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="text-gray-500">Category:</span> {course.category}
                    </div>
                    <div>
                      <span className="text-gray-500">Instructor:</span> {course.instructor}
                    </div>
                    <div>
                      <span className="text-gray-500">Students:</span> {course.enrolled.toLocaleString()}
                    </div>
                    <div>
                      <span className="text-gray-500">Rating:</span> {course.rating} ⭐
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingCourses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="flex gap-6">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-48 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{course.description}</p>
                    </div>
                    <Badge className="bg-orange-500">{course.status}</Badge>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="text-gray-500">Category:</span> {course.category}
                    </div>
                    <div>
                      <span className="text-gray-500">Instructor:</span> {course.instructor}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm">Approve Course</Button>
                    <Button variant="outline" size="sm">
                      Request Changes
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="w-4 h-4 mr-2 text-red-500" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {pendingCourses.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-600">No pending courses</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
