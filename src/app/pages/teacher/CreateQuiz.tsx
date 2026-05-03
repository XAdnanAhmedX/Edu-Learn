import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';

export function CreateQuiz() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctAnswer: 0 },
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div>
        <h1 className="text-3xl mb-2">Create Quiz</h1>
        <p className="text-gray-600">Add questions to assess student understanding</p>
      </div>

      <Card className="p-6">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm mb-2 block">Quiz Title</label>
              <Input placeholder="e.g., Module 1 Quiz" />
            </div>
            <div>
              <label className="text-sm mb-2 block">Duration (minutes)</label>
              <Input type="number" placeholder="30" />
            </div>
          </div>

          <div>
            <label className="text-sm mb-2 block">Description</label>
            <Textarea placeholder="Brief description of the quiz" rows={3} />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm mb-2 block">Passing Score (%)</label>
              <Input type="number" placeholder="70" />
            </div>
            <div>
              <label className="text-sm mb-2 block">Max Attempts</label>
              <Input type="number" placeholder="3" />
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-2xl">Questions</h2>
        <Button onClick={addQuestion} size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Question
        </Button>
      </div>

      {questions.map((q, qIndex) => (
        <Card key={qIndex} className="p-6">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg">Question {qIndex + 1}</h3>
            {questions.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeQuestion(qIndex)}
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm mb-2 block">Question Text</label>
              <Textarea placeholder="Enter your question here" rows={2} />
            </div>

            <div>
              <label className="text-sm mb-2 block">Answer Options</label>
              <div className="space-y-2">
                {q.options.map((_, oIndex) => (
                  <div key={oIndex} className="flex gap-2">
                    <Input placeholder={`Option ${oIndex + 1}`} />
                    <Button
                      variant={q.correctAnswer === oIndex ? 'default' : 'outline'}
                      size="sm"
                      className="shrink-0"
                    >
                      {q.correctAnswer === oIndex ? 'Correct' : 'Mark Correct'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm mb-2 block">Points</label>
              <Input type="number" placeholder="10" className="w-32" />
            </div>
          </div>
        </Card>
      ))}

      <div className="flex gap-2">
        <Button size="lg">Create Quiz</Button>
        <Button variant="outline" size="lg" onClick={() => navigate(-1)}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
