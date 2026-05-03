import { useNavigate, useParams } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { ArrowLeft, Calendar } from 'lucide-react';

export function CreateAssignment() {
  const navigate = useNavigate();
  const { courseId } = useParams();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div>
        <h1 className="text-3xl mb-2">Create Assignment</h1>
        <p className="text-gray-600">Create a new assignment for your students</p>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          <div>
            <label className="text-sm mb-2 block">Assignment Title</label>
            <Input placeholder="e.g., Build a Weather App" />
          </div>

          <div>
            <label className="text-sm mb-2 block">Description</label>
            <Textarea
              placeholder="Provide detailed instructions for the assignment"
              rows={6}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm mb-2 block">Due Date</label>
              <div className="relative">
                <Input type="date" />
                <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-sm mb-2 block">Maximum Score</label>
              <Input type="number" placeholder="100" />
            </div>
          </div>

          <div>
            <label className="text-sm mb-2 block">Submission Format</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Allow file uploads</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Allow text submissions</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Allow URL submissions</span>
              </label>
            </div>
          </div>

          <div>
            <label className="text-sm mb-2 block">Rubric / Grading Criteria</label>
            <Textarea
              placeholder="Define how you will grade this assignment"
              rows={4}
            />
          </div>
        </div>
      </Card>

      <div className="flex gap-2">
        <Button size="lg">Create Assignment</Button>
        <Button variant="outline" size="lg" onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
