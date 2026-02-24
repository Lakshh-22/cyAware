import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Terminal, CheckCircle, XCircle, Lock, Trophy } from 'lucide-react';
import { toast } from 'sonner';

interface Challenge {
  id: number;
  title: string;
  description: string;
  task: string;
  expectedOutput: string;
  hint: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
}

const challenges: Challenge[] = [
  {
    id: 1,
    title: "List Directory Contents",
    description: "Use the ls command to list all files and directories in the current location.",
    task: "List all files and directories including hidden ones with detailed information",
    expectedOutput: "ls -la",
    hint: "Use the -l flag for detailed information and -a flag to show hidden files",
    difficulty: 'Easy',
    points: 10
  },
  {
    id: 2,
    title: "Find Files by Extension",
    description: "Search for all .log files in the /var/log directory and its subdirectories.",
    task: "Find all files with .log extension in /var/log directory",
    expectedOutput: "find /var/log -name \"*.log\"",
    hint: "Use the find command with -name option and wildcard pattern",
    difficulty: 'Medium',
    points: 20
  },
  {
    id: 3,
    title: "Monitor Active Processes",
    description: "Display all running processes with their CPU and memory usage, sorted by CPU usage.",
    task: "Show all processes sorted by CPU usage in descending order",
    expectedOutput: "ps aux --sort=-%cpu",
    hint: "Use ps with aux flags and --sort option with -%cpu for descending CPU order",
    difficulty: 'Hard',
    points: 30
  }
];

const LinuxPractice = () => {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [completedChallenges, setCompletedChallenges] = useState<Set<number>>(new Set());
  const [totalScore, setTotalScore] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    const challenge = challenges[currentChallenge];
    const userCommand = userInput.trim().toLowerCase();
    const expectedCommand = challenge.expectedOutput.toLowerCase();

    if (userCommand === expectedCommand) {
      toast.success("Correct! Well done!");
      setCompletedChallenges(prev => new Set([...prev, challenge.id]));
      setTotalScore(prev => prev + challenge.points);
      setUserInput('');
      setShowHint(false);
    } else {
      toast.error("Not quite right. Try again or check the hint!");
    }
  };

  const handleNext = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(prev => prev + 1);
      setUserInput('');
      setShowHint(false);
    }
  };

  const handlePrevious = () => {
    if (currentChallenge > 0) {
      setCurrentChallenge(prev => prev - 1);
      setUserInput('');
      setShowHint(false);
    }
  };

  const isUnlocked = (challengeIndex: number) => {
    if (challengeIndex === 0) return true;
    return completedChallenges.has(challenges[challengeIndex - 1].id);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const challenge = challenges[currentChallenge];
  const isCompleted = completedChallenges.has(challenge.id);
  const canAccess = isUnlocked(currentChallenge);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Linux Command Practice 🐧
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Practice essential Linux commands with hands-on challenges
        </p>
        <div className="flex items-center justify-center gap-4">
          <Badge variant="outline" className="text-lg py-2 px-4">
            <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
            Score: {totalScore}
          </Badge>
        </div>
      </div>

      {/* Challenge Navigation */}
      <div className="flex justify-center gap-4 mb-8">
        {challenges.map((_, index) => (
          <Button
            key={index}
            variant={index === currentChallenge ? "default" : "outline"}
            size="sm"
            onClick={() => {
              if (isUnlocked(index)) {
                setCurrentChallenge(index);
                setUserInput('');
                setShowHint(false);
              }
            }}
            disabled={!isUnlocked(index)}
            className="relative"
          >
            {!isUnlocked(index) && <Lock className="h-4 w-4 mr-1" />}
            {completedChallenges.has(challenges[index].id) && (
              <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
            )}
            Challenge {index + 1}
          </Button>
        ))}
      </div>

      {canAccess ? (
        <Card className="max-w-4xl mx-auto cyber-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-2xl">{challenge.title}</CardTitle>
                  {isCompleted && <CheckCircle className="h-6 w-6 text-green-500" />}
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white`}>
                    {challenge.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    {challenge.points} points
                  </Badge>
                </div>
              </div>
            </div>
            <CardDescription className="text-base">
              {challenge.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Task:</h3>
                <p className="text-muted-foreground">{challenge.task}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Enter your command:</h3>
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-muted-foreground">$</div>
                    <Textarea
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      placeholder="Enter your Linux command here..."
                      className="pl-8 font-mono bg-cyber-dark text-green-400 border-primary/30"
                      rows={3}
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <Button onClick={handleSubmit} disabled={!userInput.trim()}>
                      <Terminal className="h-4 w-4 mr-2" />
                      Execute Command
                    </Button>
                    
                    <Button variant="outline" onClick={() => setShowHint(!showHint)}>
                      {showHint ? 'Hide Hint' : 'Show Hint'}
                    </Button>
                  </div>
                </div>
              </div>

              {showHint && (
                <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <h4 className="font-medium text-yellow-600 mb-2">💡 Hint:</h4>
                  <p className="text-sm">{challenge.hint}</p>
                </div>
              )}

              {isCompleted && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <h4 className="font-medium text-green-600">Completed!</h4>
                  </div>
                  <p className="text-sm text-green-600">
                    Great job! You earned {challenge.points} points.
                  </p>
                  <div className="mt-3">
                    <p className="text-sm font-medium">Expected command:</p>
                    <code className="text-sm bg-green-900/20 text-green-400 px-2 py-1 rounded">
                      {challenge.expectedOutput}
                    </code>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentChallenge === 0}
              >
                Previous Challenge
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={currentChallenge === challenges.length - 1 || !isCompleted}
              >
                Next Challenge
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="max-w-2xl mx-auto cyber-border">
          <CardContent className="text-center py-12">
            <Lock className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Challenge Locked</h3>
            <p className="text-muted-foreground">
              Complete the previous challenge to unlock this one.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Progress Summary */}
      <Card className="max-w-2xl mx-auto cyber-border">
        <CardHeader>
          <CardTitle>Progress Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Completed Challenges:</span>
              <span>{completedChallenges.size} / {challenges.length}</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(completedChallenges.size / challenges.length) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              {challenges.map((challenge, index) => (
                <div key={challenge.id} className="space-y-1">
                  <div className="font-medium">{challenge.difficulty}</div>
                  <div className="flex justify-center">
                    {completedChallenges.has(challenge.id) ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : isUnlocked(index) ? (
                      <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                    ) : (
                      <Lock className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LinuxPractice;