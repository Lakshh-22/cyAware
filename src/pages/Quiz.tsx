import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Brain, CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const cybersecurityQuestions: Question[] = [
  {
    id: 1,
    question: "What is the primary purpose of a firewall in cybersecurity?",
    options: [
      "To speed up internet connection",
      "To monitor and control network traffic",
      "To store passwords securely",
      "To encrypt files"
    ],
    correctAnswer: 1,
    explanation: "A firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules, acting as a barrier between trusted and untrusted networks."
  },
  {
    id: 2,
    question: "Which of the following is considered a strong password practice?",
    options: [
      "Using the same password for all accounts",
      "Using only lowercase letters",
      "Including a mix of letters, numbers, and symbols",
      "Using personal information like birthdate"
    ],
    correctAnswer: 2,
    explanation: "Strong passwords should include a combination of uppercase and lowercase letters, numbers, and special symbols, making them harder to crack."
  },
  {
    id: 3,
    question: "What does 'phishing' refer to in cybersecurity?",
    options: [
      "A type of computer virus",
      "Fraudulent attempts to obtain sensitive information",
      "A network scanning technique",
      "A method of data encryption"
    ],
    correctAnswer: 1,
    explanation: "Phishing is a social engineering attack where criminals impersonate legitimate organizations to steal sensitive information like passwords or credit card numbers."
  },
  {
    id: 4,
    question: "What is two-factor authentication (2FA)?",
    options: [
      "Using two different passwords",
      "Logging in twice to verify identity",
      "Using two security methods to verify identity",
      "Having two user accounts"
    ],
    correctAnswer: 2,
    explanation: "Two-factor authentication requires two different authentication factors (like a password and a code sent to your phone) to verify your identity, adding an extra layer of security."
  },
  {
    id: 5,
    question: "What should you do if you suspect your computer has malware?",
    options: [
      "Continue using it normally",
      "Disconnect from the internet and run a security scan",
      "Delete all your files immediately",
      "Share your files with others quickly"
    ],
    correctAnswer: 1,
    explanation: "If you suspect malware, disconnect from the internet to prevent data theft or further damage, then run a comprehensive security scan using updated antivirus software."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === cybersecurityQuestions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setAnswers(prev => [...prev, selectedAnswer]);

    if (currentQuestion < cybersecurityQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / cybersecurityQuestions.length) * 100;
    if (percentage >= 80) return { message: "Excellent! You're a cybersecurity expert! 🏆", color: "text-green-600" };
    if (percentage >= 60) return { message: "Good job! Keep learning to improve further. 👍", color: "text-blue-600" };
    if (percentage >= 40) return { message: "Not bad, but there's room for improvement. 📚", color: "text-yellow-600" };
    return { message: "Keep studying! Cybersecurity knowledge is crucial. 💪", color: "text-red-600" };
  };

  if (quizCompleted) {
    const { message, color } = getScoreMessage();
    
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto cyber-border">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl bg-gradient-cyber bg-clip-text text-transparent">
              Quiz Completed! 🎉
            </CardTitle>
            <CardDescription>Here are your results</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                {score}/{cybersecurityQuestions.length}
              </div>
              <div className={`text-xl ${color}`}>
                {message}
              </div>
              <Progress value={(score / cybersecurityQuestions.length) * 100} className="w-full" />
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">Review Your Answers:</h3>
              {cybersecurityQuestions.map((question, index) => (
                <div key={question.id} className="p-3 rounded-lg bg-muted">
                  <div className="flex items-start gap-2 mb-2">
                    {answers[index] === question.correctAnswer ? (
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-sm">{question.question}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Your answer: {question.options[answers[index]]}
                      </p>
                      {answers[index] !== question.correctAnswer && (
                        <p className="text-xs text-green-600 mt-1">
                          Correct: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={resetQuiz} className="w-full">
              <RotateCcw className="h-4 w-4 mr-2" />
              Take Quiz Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
            Cybersecurity Knowledge Quiz
          </h1>
          <p className="text-muted-foreground">
            Test your cybersecurity knowledge with these essential questions
          </p>
          <div className="flex items-center justify-center gap-4">
            <Brain className="h-6 w-6 text-primary" />
            <Progress 
              value={((currentQuestion) / cybersecurityQuestions.length) * 100} 
              className="flex-1 max-w-xs" 
            />
            <span className="text-sm text-muted-foreground">
              {currentQuestion + 1} / {cybersecurityQuestions.length}
            </span>
          </div>
        </div>

        <Card className="cyber-border">
          <CardHeader>
            <CardTitle className="text-xl">
              Question {currentQuestion + 1}
            </CardTitle>
            <CardDescription>
              {cybersecurityQuestions[currentQuestion].question}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <RadioGroup 
              value={selectedAnswer?.toString()} 
              onValueChange={(value) => setSelectedAnswer(parseInt(value))}
              className="space-y-3"
              key={currentQuestion}
            >
              {cybersecurityQuestions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} className="mt-1" />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            
            <Button 
              onClick={handleAnswerSubmit} 
              disabled={selectedAnswer === null}
              className="w-full"
            >
              {currentQuestion < cybersecurityQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Quiz;