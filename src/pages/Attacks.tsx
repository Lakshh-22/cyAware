import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Play, Shield, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

interface Attack {
  id: string;
  name: string;
  description: string;
  function: string;
  prevention: string[];
  demoUrl: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  quiz: {
    question: string;
    options: string[];
    correctAnswer: number;
  }[];
}

const attacks: Attack[] = [
  {
    id: '1',
    name: 'Phishing Attack',
    description: 'A social engineering attack that uses deceptive emails to steal credentials or install malware.',
    function: 'Trick users into revealing sensitive information by impersonating trusted entities through fraudulent emails, websites, or messages.',
    prevention: [
      'Always verify sender authenticity before clicking links',
      'Check URL spelling and domain carefully',
      'Use multi-factor authentication',
      'Keep software and browsers updated',
      'Be cautious of urgent or threatening messages'
    ],
    demoUrl: 'https://www.youtube.com/watch?v=XVkUAhMl42g',
    difficulty: 'Easy',
    quiz: [
      {
        question: 'What is the primary goal of a phishing attack?',
        options: ['To overload servers', 'To steal personal information', 'To delete files', 'To slow down computers'],
        correctAnswer: 1
      },
      {
        question: 'Which is a common sign of a phishing email?',
        options: ['Perfect grammar', 'Urgent action required', 'Personalized content', 'Company logo'],
        correctAnswer: 1
      },
      {
        question: 'What should you do if you receive a suspicious email?',
        options: ['Click all links to verify', 'Forward to friends', 'Delete immediately and report', 'Reply asking for verification'],
        correctAnswer: 2
      },
      {
        question: 'Which email characteristic is NOT typically found in phishing attempts?',
        options: ['Generic greetings', 'Urgent deadlines', 'Personalized account details', 'Suspicious attachments'],
        correctAnswer: 2
      },
      {
        question: 'What is spear phishing?',
        options: ['Mass email attacks', 'Targeted attacks on specific individuals', 'Email encryption method', 'Virus protection technique'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: '2',
    name: 'SQL Injection',
    description: 'A code injection technique that exploits vulnerabilities in database queries.',
    function: 'Insert malicious SQL code into application queries to access, modify, or delete database information unauthorized.',
    prevention: [
      'Use parameterized queries and prepared statements',
      'Implement input validation and sanitization',
      'Apply the principle of least privilege for database accounts',
      'Regular security testing and code reviews',
      'Keep database software updated'
    ],
    demoUrl: 'https://www.youtube.com/watch?v=_jKylhJtPmI',
    difficulty: 'Medium',
    quiz: [
      {
        question: 'What does SQL injection primarily target?',
        options: ['Web browsers', 'Database systems', 'Email servers', 'Operating systems'],
        correctAnswer: 1
      },
      {
        question: 'Which is the best defense against SQL injection?',
        options: ['Strong passwords', 'Parameterized queries', 'Firewalls', 'Antivirus software'],
        correctAnswer: 1
      },
      {
        question: 'What is a common SQL injection payload?',
        options: ["'; DROP TABLE users; --", 'SELECT * FROM data', 'UPDATE password', 'CREATE DATABASE'],
        correctAnswer: 0
      },
      {
        question: 'Which input validation technique helps prevent SQL injection?',
        options: ['Length checking only', 'Whitelist validation', 'Case conversion', 'Compression'],
        correctAnswer: 1
      },
      {
        question: 'What does the OWASP Top 10 rank SQL injection as?',
        options: ['Low risk', 'Critical security risk', 'Medium risk', 'Informational'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: '3',
    name: 'DDoS Attack',
    description: 'Distributed Denial of Service attack that overwhelms systems with traffic.',
    function: 'Flood target systems with massive amounts of traffic from multiple sources to make services unavailable to legitimate users.',
    prevention: [
      'Use DDoS protection services and CDNs',
      'Implement rate limiting and traffic filtering',
      'Maintain redundant infrastructure',
      'Monitor network traffic for anomalies',
      'Have incident response plans ready'
    ],
    demoUrl: 'https://www.youtube.com/watch?v=ilhGh9CEIwM',
    difficulty: 'Medium',
    quiz: [
      {
        question: 'What does DDoS stand for?',
        options: ['Direct Denial of Service', 'Distributed Denial of Service', 'Dynamic Denial of Service', 'Data Denial of Service'],
        correctAnswer: 1
      },
      {
        question: 'What is the main goal of a DDoS attack?',
        options: ['Steal data', 'Make services unavailable', 'Install malware', 'Gain admin access'],
        correctAnswer: 1
      },
      {
        question: 'Which type of DDoS attack targets application layer?',
        options: ['Volume attacks', 'Protocol attacks', 'Application layer attacks', 'Network layer attacks'],
        correctAnswer: 2
      },
      {
        question: 'What is a botnet in the context of DDoS?',
        options: ['Network of infected computers', 'Security software', 'Firewall system', 'Encryption protocol'],
        correctAnswer: 0
      },
      {
        question: 'Which service can help mitigate DDoS attacks?',
        options: ['VPN', 'CDN with DDoS protection', 'Email server', 'File sharing service'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: '4',
    name: 'Man-in-the-Middle',
    description: 'An attack where the attacker secretly intercepts and relays communications.',
    function: 'Position between two communicating parties to eavesdrop, modify, or inject malicious content into the communication.',
    prevention: [
      'Use HTTPS and encrypted connections',
      'Implement certificate pinning',
      'Avoid public Wi-Fi for sensitive activities',
      'Use VPNs for secure connections',
      'Verify SSL certificates carefully'
    ],
    demoUrl: 'https://www.youtube.com/watch?v=DgqID9k83oQ',
    difficulty: 'Hard',
    quiz: [
      {
        question: 'Where does a Man-in-the-Middle attacker position themselves?',
        options: ['On the server', 'Between communicating parties', 'On the client', 'In the database'],
        correctAnswer: 1
      },
      {
        question: 'Which protocol helps prevent MITM attacks?',
        options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'],
        correctAnswer: 2
      },
      {
        question: 'What is SSL/TLS certificate pinning?',
        options: ['Password protection', 'Associating a host with expected certificate', 'Email encryption', 'File compression'],
        correctAnswer: 1
      },
      {
        question: 'Which network is most vulnerable to MITM attacks?',
        options: ['Private corporate network', 'Public Wi-Fi', 'VPN connection', 'Ethernet connection'],
        correctAnswer: 1
      },
      {
        question: 'What does a MITM attacker typically try to intercept?',
        options: ['System updates', 'Login credentials', 'System logs', 'Cache files'],
        correctAnswer: 1
      }
    ]
  }
];

const Attacks = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<Attack | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const handleQuizSubmit = () => {
    if (selectedAnswer === null || !selectedQuiz) return;
    
    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);
    
    if (currentQuestion < selectedQuiz.quiz.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      // Force re-render to clear radio selection
      setTimeout(() => setSelectedAnswer(null), 0);
    } else {
        // Calculate final score
        const finalScore = newAnswers.reduce((acc, answer, index) => {
          return acc + (answer === selectedQuiz.quiz[index].correctAnswer ? 1 : 0);
        }, 0);
        setScore(finalScore);
        setQuizCompleted(true);
        
        // Update attacks learned and score in localStorage
        const currentAttacksLearned = parseInt(localStorage.getItem('attacks_learned') || '0');
        const currentAttacksScore = parseInt(localStorage.getItem('attacks_score') || '0');
        
        // Only increment if this is a new attack completion (assuming each attack can only be completed once)
        const completedAttacks = JSON.parse(localStorage.getItem('completed_attacks') || '[]');
        if (!completedAttacks.includes(selectedQuiz.id)) {
          localStorage.setItem('attacks_learned', (currentAttacksLearned + 1).toString());
          localStorage.setItem('attacks_score', (currentAttacksScore + (finalScore * 10)).toString());
          completedAttacks.push(selectedQuiz.id);
          localStorage.setItem('completed_attacks', JSON.stringify(completedAttacks));
        }
      }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Cyber Attacks Library
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Learn about common cybersecurity attacks, understand how they work, and discover prevention strategies.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {attacks.map((attack) => (
          <Card key={attack.id} className="cyber-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  {attack.name}
                </CardTitle>
                <Badge className={`${getDifficultyColor(attack.difficulty)} text-white`}>
                  {attack.difficulty}
                </Badge>
              </div>
              <CardDescription>{attack.description}</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  How it works:
                </h4>
                <p className="text-sm text-muted-foreground">{attack.function}</p>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2">Prevention Tips:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {attack.prevention.slice(0, 3).map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <Button 
                  asChild 
                  size="sm" 
                  className="flex-1"
                >
                  <a href={attack.demoUrl} target="_blank" rel="noopener noreferrer">
                    <Play className="h-4 w-4 mr-2" />
                    Watch Demo
                  </a>
                </Button>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => {
                        setSelectedQuiz(attack);
                        setCurrentQuestion(0);
                        setSelectedAnswer(null);
                        setUserAnswers([]);
                        setQuizCompleted(false);
                        setScore(0);
                      }}
                    >
                      Take Quiz
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>{attack.name} Quiz</DialogTitle>
                      <DialogDescription>
                        {quizCompleted ? 'Quiz Results' : `Question ${currentQuestion + 1} of ${attack.quiz.length}`}
                      </DialogDescription>
                    </DialogHeader>
                    
                    {selectedQuiz && (
                      <div className="space-y-4">
                        {!quizCompleted ? (
                          <>
                            <h3 className="font-medium">
                              {selectedQuiz.quiz[currentQuestion].question}
                            </h3>
                            
                            <RadioGroup 
                              value={selectedAnswer !== null ? selectedAnswer.toString() : ""} 
                              onValueChange={(value) => setSelectedAnswer(parseInt(value))}
                              key={`question-${currentQuestion}`}
                            >
                              {selectedQuiz.quiz[currentQuestion].options.map((option, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                                  <Label htmlFor={`option-${index}`} className="flex-1">
                                    {option}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                            
                            <Button 
                              onClick={handleQuizSubmit} 
                              disabled={selectedAnswer === null}
                              className="w-full"
                            >
                              {currentQuestion < selectedQuiz.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
                            </Button>
                          </>
                        ) : (
                          <>
                            <div className="text-center space-y-4">
                              <div className="text-2xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                                {score}/{selectedQuiz.quiz.length}
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {score === selectedQuiz.quiz.length ? 'Perfect! 🎉' : 
                                 score >= selectedQuiz.quiz.length * 0.8 ? 'Great job! 👏' : 
                                 score >= selectedQuiz.quiz.length * 0.6 ? 'Good work! 👍' : 'Keep learning! 📚'}
                              </p>
                            </div>
                            
                            <div className="space-y-2 max-h-48 overflow-y-auto">
                              <h4 className="font-medium text-sm">Review Answers:</h4>
                              {selectedQuiz.quiz.map((question, index) => (
                                <div key={index} className="p-2 rounded bg-muted text-xs">
                                  <div className="flex items-start gap-2">
                                    {userAnswers[index] === question.correctAnswer ? (
                                      <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                                    ) : (
                                      <XCircle className="h-3 w-3 text-red-600 mt-0.5 flex-shrink-0" />
                                    )}
                                    <div>
                                      <p className="font-medium">{question.question}</p>
                                      <p className="text-muted-foreground">
                                        Your: {question.options[userAnswers[index]]}
                                      </p>
                                      {userAnswers[index] !== question.correctAnswer && (
                                        <p className="text-green-600">
                                          Correct: {question.options[question.correctAnswer]}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            <Button 
                              onClick={() => {
                                setSelectedQuiz(null);
                                setCurrentQuestion(0);
                                setSelectedAnswer(null);
                                setUserAnswers([]);
                                setQuizCompleted(false);
                                setScore(0);
                              }}
                              className="w-full"
                            >
                              Close
                            </Button>
                          </>
                        )}
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Attacks;