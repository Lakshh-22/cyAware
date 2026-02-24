import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Code, Trophy, CheckCircle, Lock, Play } from 'lucide-react';

interface CodingChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  examples: {
    input: string;
    output: string;
  }[];
  solutions: {
    [key: string]: string;
  };
}

const codingChallenges: CodingChallenge[] = [
  {
    id: 'easy',
    title: 'Hello World',
    description: 'Write a program that prints "Hello, World!" to the console.',
    difficulty: 'Easy',
    points: 100,
    examples: [
      {
        input: 'No input required',
        output: 'Hello, World!'
      }
    ],
    solutions: {
      python: 'print("Hello, World!")',
      java: `public class Solution {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
      c: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`
    }
  },
  {
    id: 'medium',
    title: 'Sum of Two Numbers',
    description: 'Write a function that takes two integers and returns their sum.',
    difficulty: 'Medium',
    points: 200,
    examples: [
      {
        input: 'a = 5, b = 3',
        output: '8'
      },
      {
        input: 'a = -1, b = 1',
        output: '0'
      }
    ],
    solutions: {
      python: `def add_numbers(a, b):
    return a + b

# Example usage
result = add_numbers(5, 3)
print(result)`,
      java: `public class Solution {
    public static int addNumbers(int a, int b) {
        return a + b;
    }
    
    public static void main(String[] args) {
        int result = addNumbers(5, 3);
        System.out.println(result);
    }
}`,
      cpp: `#include <iostream>
using namespace std;

int addNumbers(int a, int b) {
    return a + b;
}

int main() {
    int result = addNumbers(5, 3);
    cout << result << endl;
    return 0;
}`,
      c: `#include <stdio.h>

int addNumbers(int a, int b) {
    return a + b;
}

int main() {
    int result = addNumbers(5, 3);
    printf("%d\\n", result);
    return 0;
}`
    }
  },
  {
    id: 'hard',
    title: 'Fibonacci Sequence',
    description: 'Write a function that returns the nth number in the Fibonacci sequence (0, 1, 1, 2, 3, 5, 8, ...).',
    difficulty: 'Hard',
    points: 300,
    examples: [
      {
        input: 'n = 0',
        output: '0'
      },
      {
        input: 'n = 5',
        output: '5'
      },
      {
        input: 'n = 10',
        output: '55'
      }
    ],
    solutions: {
      python: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Example usage
result = fibonacci(10)
print(result)`,
      java: `public class Solution {
    public static int fibonacci(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacci(n-1) + fibonacci(n-2);
    }
    
    public static void main(String[] args) {
        int result = fibonacci(10);
        System.out.println(result);
    }
}`,
      cpp: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n-1) + fibonacci(n-2);
}

int main() {
    int result = fibonacci(10);
    cout << result << endl;
    return 0;
}`,
      c: `#include <stdio.h>

int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n-1) + fibonacci(n-2);
}

int main() {
    int result = fibonacci(10);
    printf("%d\\n", result);
    return 0;
}`
    }
  }
];

const languages = [
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'c', label: 'C' }
];

const CodingPractice = () => {
  const [completedChallenges, setCompletedChallenges] = useState<Set<string>>(new Set());
  const [currentChallenge, setCurrentChallenge] = useState<string>('easy');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('python');
  const [userCode, setUserCode] = useState<string>('');
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const getCurrentChallenge = () => codingChallenges.find(c => c.id === currentChallenge);
  
  const isLocked = (challengeId: string) => {
    if (challengeId === 'easy') return false;
    if (challengeId === 'medium') return !completedChallenges.has('easy');
    if (challengeId === 'hard') return !completedChallenges.has('medium');
    return false;
  };

  const handleSubmit = () => {
    if (userCode.trim()) {
      setCompletedChallenges(prev => new Set([...prev, currentChallenge]));
      alert(`🎉 Great job! Challenge completed! You earned ${getCurrentChallenge()?.points} points!`);
    } else {
      alert('Please write some code before submitting!');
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

  const totalPoints = Array.from(completedChallenges)
    .map(id => codingChallenges.find(c => c.id === id)?.points || 0)
    .reduce((sum, points) => sum + points, 0);

  const challenge = getCurrentChallenge();

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Coding Practice 💻
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Practice your programming skills with these coding challenges. Complete them in order to unlock the next level!
        </p>
      </div>

      {/* Stats Dashboard */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
            <div className="text-2xl font-bold">{totalPoints}</div>
            <div className="text-sm text-muted-foreground">Total Points</div>
          </CardContent>
        </Card>
        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold">{completedChallenges.size}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <Code className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold">{languages.length}</div>
            <div className="text-sm text-muted-foreground">Languages</div>
          </CardContent>
        </Card>
      </div>

      {/* Challenge Selection */}
      <div className="grid md:grid-cols-3 gap-4">
        {codingChallenges.map((challenge) => (
          <Card 
            key={challenge.id} 
            className={`cursor-pointer transition-all cyber-border ${
              currentChallenge === challenge.id ? 'ring-2 ring-primary' : ''
            } ${isLocked(challenge.id) ? 'opacity-50' : ''}`}
            onClick={() => !isLocked(challenge.id) && setCurrentChallenge(challenge.id)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isLocked(challenge.id) ? (
                    <Lock className="h-5 w-5 text-gray-500" />
                  ) : completedChallenges.has(challenge.id) ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Code className="h-5 w-5 text-primary" />
                  )}
                  <CardTitle className="text-lg">{challenge.title}</CardTitle>
                </div>
                <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white text-xs`}>
                  {challenge.difficulty}
                </Badge>
              </div>
              <CardDescription>
                {isLocked(challenge.id) ? 'Complete previous challenge to unlock' : `${challenge.points} points`}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {challenge && !isLocked(challenge.id) && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Challenge Details */}
          <Card className="cyber-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">{challenge.title}</CardTitle>
                <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white`}>
                  {challenge.difficulty} - {challenge.points} pts
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Description:</h4>
                <p className="text-sm text-muted-foreground">
                  {challenge.description}
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Examples:</h4>
                {challenge.examples.map((example, index) => (
                  <div key={index} className="bg-muted p-3 rounded-lg text-sm font-mono mb-2">
                    <div><strong>Input:</strong> {example.input}</div>
                    <div><strong>Output:</strong> {example.output}</div>
                  </div>
                ))}
              </div>

              {showSolution && (
                <div>
                  <h4 className="font-medium mb-2">💡 Solution ({selectedLanguage}):</h4>
                  <pre className="bg-muted p-3 rounded-lg text-sm overflow-x-auto">
                    <code>{challenge.solutions[selectedLanguage]}</code>
                  </pre>
                </div>
              )}

              <Button
                variant="outline"
                onClick={() => setShowSolution(!showSolution)}
                className="w-full"
              >
                {showSolution ? 'Hide Solution' : 'Show Solution'}
              </Button>
            </CardContent>
          </Card>

          {/* Code Editor */}
          <Card className="cyber-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Code Editor</CardTitle>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder={`Write your ${selectedLanguage} code here...`}
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="font-mono text-sm min-h-64"
              />

              <div className="flex gap-2">
                <Button 
                  onClick={handleSubmit}
                  disabled={completedChallenges.has(challenge.id)}
                  className="flex-1"
                >
                  <Play className="h-4 w-4 mr-2" />
                  {completedChallenges.has(challenge.id) ? 'Completed' : 'Submit Solution'}
                </Button>
              </div>

              {completedChallenges.has(challenge.id) && (
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                    ✅ Challenge completed! You earned {challenge.points} points.
                    {challenge.id === 'easy' && !completedChallenges.has('medium') && ' Medium challenge unlocked!'}
                    {challenge.id === 'medium' && !completedChallenges.has('hard') && ' Hard challenge unlocked!'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Progress Summary */}
      {completedChallenges.size > 0 && (
        <Card className="cyber-border bg-gradient-card">
          <CardHeader>
            <CardTitle className="text-center">Your Progress 🎯</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-3xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
              {Math.round((completedChallenges.size / codingChallenges.length) * 100)}% Complete
            </div>
            <p className="text-muted-foreground">
              You've completed {completedChallenges.size} out of {codingChallenges.length} challenges
            </p>
            {completedChallenges.size === codingChallenges.length && (
              <div className="text-lg text-green-600 font-medium">
                🏆 Congratulations! You've completed all coding challenges!
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CodingPractice;