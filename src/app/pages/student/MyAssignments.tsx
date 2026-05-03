import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { mockAssignments, mockCourses } from '../../data/mockData';
import { Upload, Calendar, Clock, CheckCircle } from 'lucide-react';

export function MyAssignments() {
  const assignments = mockAssignments.map((assignment) => {
    const course = mockCourses.find((c) => c.id === assignment.courseId);
    return { ...assignment, courseName: course?.title || 'Unknown Course' };
  });

  const pendingAssignments = assignments.filter((a) => !a.submissions?.length);
  const submittedAssignments = assignments.filter((a) => a.submissions?.length);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">My Assignments</h1>
        <p className="text-gray-600">Submit and track your assignments</p>
      </div>

      {/* Pending Assignments */}
      <div>
        <h2 className="text-2xl mb-4">Pending Submissions</h2>
        <div className="space-y-4">
          {pendingAssignments.map((assignment) => {
            const daysUntilDue = Math.ceil(
              (new Date(assignment.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );
            const isOverdue = daysUntilDue < 0;
            const isUrgent = daysUntilDue <= 3 && daysUntilDue >= 0;

            return (
              <Card key={assignment.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl">{assignment.title}</h3>
                      {isOverdue && <Badge className="bg-red-500">Overdue</Badge>}
                      {isUrgent && <Badge className="bg-orange-500">Due Soon</Badge>}
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{assignment.courseName}</p>
                    <p className="text-gray-700 mb-4">{assignment.description}</p>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-6">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{Math.abs(daysUntilDue)} days {isOverdue ? 'overdue' : 'remaining'}</span>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="mb-3">Submit Your Work</h4>
                      <Textarea
                        placeholder="Describe your submission or paste links..."
                        className="mb-3"
                        rows={4}
                      />
                      <div className="flex gap-2">
                        <Button>
                          <Upload className="w-4 h-4 mr-2" />
                          Upload File
                        </Button>
                        <Button variant="outline">Submit Assignment</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}

          {pendingAssignments.length === 0 && (
            <Card className="p-8 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-600">No pending assignments. Great job!</p>
            </Card>
          )}
        </div>
      </div>

      {/* Submitted Assignments */}
      {submittedAssignments.length > 0 && (
        <div>
          <h2 className="text-2xl mb-4">Submitted Assignments</h2>
          <div className="space-y-4">
            {submittedAssignments.map((assignment) => {
              const submission = assignment.submissions?.[0];
              
              return (
                <Card key={assignment.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl">{assignment.title}</h3>
                        <Badge className="bg-blue-500">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Submitted
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{assignment.courseName}</p>
                    </div>
                  </div>

                  {submission && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                        <div>
                          <p className="text-gray-600">Submitted</p>
                          <p>{new Date(submission.submittedAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Status</p>
                          <p className="capitalize">{submission.status}</p>
                        </div>
                      </div>
                      {submission.score !== undefined && (
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-gray-600 text-sm mb-1">Grade</p>
                          <p className="text-2xl">{submission.score}/{assignment.maxScore}</p>
                          {submission.feedback && (
                            <div className="mt-3">
                              <p className="text-gray-600 text-sm mb-1">Feedback</p>
                              <p className="text-sm">{submission.feedback}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
