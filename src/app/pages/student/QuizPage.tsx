import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { RadioGroup, RadioGroupItem } from '../../components/ui/radio-group';
import { Label } from '../../components/ui/label';
import { Progress } from '../../components/ui/progress';
import { mockQuizzes } from '../../data/mockData';
import { Clock, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';

export function QuizPage() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const quiz = mockQuizzes.find((q) => q.id === quizId);
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(quiz?.duration ? quiz.duration * 60 : 1800);

  if (!quiz) {
    return <div>Quiz not found</div>;
  }

  const question = quiz.questions[currentQuestion];
  const totalQuestions = quiz.questions.length;
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return (correct / totalQuestions) * 100;
  };

  if (showResults) {
    const score = calculateScore();
    const passed = score >= quiz.passingScore;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="p-8 text-center">
          <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${
            passed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {passed ? (
              <CheckCircle className="w-10 h-10 text-green-600" />
            ) : (
              <XCircle className="w-10 h-10 text-red-600" />
            )}
          </div>
          
          <h2 className="text-3xl mb-2">{passed ? 'Congratulations!' : 'Keep Trying!'}</h2>
          <p className="text-gray-600 mb-8">
            {passed
              ? 'You have successfully passed this quiz.'
              : 'You did not pass this time. Review the material and try again.'}
          </p>

          <div className="grid grid-cols-3 gap-6 mb-8">
            <div>
              <p className="text-3xl mb-1">{score.toFixed(0)}%</p>
              <p className="text-sm text-gray-600">Your Score</p>
            </div>
            <div>
              <p className="text-3xl mb-1">{quiz.passingScore}%</p>
              <p className="text-sm text-gray-600">Passing Score</p>
            </div>
            <div>
              <p className="text-3xl mb-1">
                {Object.keys(answers).length}/{totalQuestions}
              </p>
              <p className="text-sm text-gray-600">Questions</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button onClick={() => navigate('/student/my-courses')}>Back to Courses</Button>
            {!passed && (
              <Button variant="outline" onClick={() => window.location.reload()}>
                Retry Quiz
              </Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl mb-1">{quiz.title}</h1>
            <p className="text-sm text-gray-600">{quiz.description}</p>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-5 h-5" />
            <span>{Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="mb-8">
          <h3 className="text-lg mb-6">{question.question}</h3>
          <RadioGroup
            value={answers[question.id]?.toString()}
            onValueChange={(value) =>
              setAnswers({ ...answers, [question.id]: parseInt(value) })
            }
          >
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={answers[question.id] === undefined}
          >
            {currentQuestion === totalQuestions - 1 ? 'Submit Quiz' : 'Next Question'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
