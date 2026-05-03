import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { mockInstructorRequests } from '../../data/mockData';
import { Check, X, Eye } from 'lucide-react';

export function ManageInstructors() {
  const pendingRequests = mockInstructorRequests.filter((r) => r.status === 'pending');
  const approvedInstructors = mockInstructorRequests.filter((r) => r.status === 'approved');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Manage Instructors</h1>
        <p className="text-gray-600">Review and approve instructor applications</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending Applications ({pendingRequests.length})
          </TabsTrigger>
          <TabsTrigger value="approved">
            Active Instructors ({approvedInstructors.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingRequests.map((request) => (
            <Card key={request.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl mb-1">{request.name}</h3>
                  <p className="text-sm text-gray-600">{request.email}</p>
                </div>
                <Badge className="bg-orange-500">Pending Review</Badge>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm mb-2">Bio</p>
                  <p className="text-sm text-gray-700">{request.bio}</p>
                </div>
                <div>
                  <p className="text-sm mb-2">Qualifications</p>
                  <p className="text-sm text-gray-700">{request.qualifications}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    Applied on {new Date(request.appliedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button>
                  <Check className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button variant="outline">
                  <Eye className="w-4 h-4 mr-2" />
                  View Portfolio
                </Button>
                <Button variant="outline">
                  <X className="w-4 h-4 mr-2 text-red-500" />
                  Reject
                </Button>
              </div>
            </Card>
          ))}

          {pendingRequests.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-600">No pending applications</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              {[
                { name: 'Sarah Smith', courses: 2, students: 3390, rating: 4.8 },
                { name: 'Michael Johnson', courses: 1, students: 892, rating: 4.6 },
                { name: 'Emily Chen', courses: 1, students: 1567, rating: 4.7 },
                { name: 'David Brown', courses: 1, students: 1098, rating: 4.5 },
              ].map((instructor, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div>
                    <p className="mb-1">{instructor.name}</p>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>{instructor.courses} courses</span>
                      <span>{instructor.students.toLocaleString()} students</span>
                      <span>{instructor.rating} ⭐</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
