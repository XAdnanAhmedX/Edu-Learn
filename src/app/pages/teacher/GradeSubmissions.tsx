import { useState } from 'react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { mockAssignments } from '../../data/mockData';
import { Download, ExternalLink } from 'lucide-react';

export function GradeSubmissions() {
  const [selectedSubmission, setSelectedSubmission] = useState<string | null>(null);

  const pendingSubmissions = mockAssignments.flatMap((assignment) =>
    (assignment.submissions || [])
      .filter((s) => s.status === 'pending')
      .map((s) => ({ ...s, assignmentTitle: assignment.title, maxScore: assignment.maxScore }))
  );

  const gradedSubmissions = mockAssignments.flatMap((assignment) =>
    (assignment.submissions || [])
      .filter((s) => s.status === 'graded')
      .map((s) => ({ ...s, assignmentTitle: assignment.title, maxScore: assignment.maxScore }))
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl mb-2">Grade Submissions</h1>
        <p className="text-gray-600">Review and grade student work</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending ({pendingSubmissions.length})
          </TabsTrigger>
          <TabsTrigger value="graded">
            Graded ({gradedSubmissions.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingSubmissions.map((submission) => (
            <Card key={submission.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg mb-1">{submission.assignmentTitle}</h3>
                  <p className="text-sm text-gray-600">
                    Submitted by {submission.studentName}
                  </p>
                </div>
                <Badge className="bg-orange-500">Pending Review</Badge>
              </div>

              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Submission</p>
                <p className="mb-3">{submission.content}</p>
                {submission.fileUrl && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download File
                    </Button>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 space-y-4">
                <div>
                  <label className="text-sm mb-2 block">Score (out of {submission.maxScore})</label>
                  <Input type="number" placeholder="0" className="w-32" max={submission.maxScore} />
                </div>
                <div>
                  <label className="text-sm mb-2 block">Feedback</label>
                  <Textarea
                    placeholder="Provide detailed feedback for the student"
                    rows={4}
                  />
                </div>
                <div className="flex gap-2">
                  <Button>Submit Grade</Button>
                  <Button variant="outline">Request Revision</Button>
                </div>
              </div>
            </Card>
          ))}

          {pendingSubmissions.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-600">No pending submissions to grade</p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="graded" className="space-y-4">
          {gradedSubmissions.map((submission) => (
            <Card key={submission.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg mb-1">{submission.assignmentTitle}</h3>
                  <p className="text-sm text-gray-600">
                    Submitted by {submission.studentName}
                  </p>
                </div>
                <Badge className="bg-green-500">Graded</Badge>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Score</p>
                  <p className="text-2xl">
                    {submission.score}/{submission.maxScore}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Submitted</p>
                  <p>{new Date(submission.submittedAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Percentage</p>
                  <p className="text-2xl">
                    {submission.score && submission.maxScore
                      ? Math.round((submission.score / submission.maxScore) * 100)
                      : 0}%
                  </p>
                </div>
              </div>

              {submission.feedback && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Feedback</p>
                  <p className="text-sm">{submission.feedback}</p>
                </div>
              )}
            </Card>
          ))}

          {gradedSubmissions.length === 0 && (
            <Card className="p-12 text-center">
              <p className="text-gray-600">No graded submissions yet</p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
