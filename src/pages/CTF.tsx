import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Flag, Trophy, CheckCircle, Globe, Hash, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CTFChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  flag: string;
  hint: string;
  category: 'Web Security' | 'Cryptography' | 'Network Security';
}

const ctfChallenges: CTFChallenge[] = [
  // Web Security - Easy
  {
    id: 'web_easy',
    title: 'Find the Flag',
    description: 'The flag is hidden in plain sight. Look for: FLAG{HIDDEN_IN_PLAIN_SIGHT}',
    difficulty: 'Easy',
    points: 100,
    flag: 'FLAG{HIDDEN_IN_PLAIN_SIGHT}',
    hint: 'The flag is already shown in the description',
    category: 'Web Security'
  },
  // Web Security - Medium
  {
    id: 'web_medium',
    title: 'Base64 Web Flag',
    description: 'Decode this Base64 string to find the flag: RkxBR3tXRUJfQkFTRTY0fQ==',
    difficulty: 'Medium',
    points: 200,
    flag: 'FLAG{WEB_BASE64}',
    hint: 'Use any Base64 decoder tool',
    category: 'Web Security'
  },
  // Web Security - Hard
  {
    id: 'web_hard',
    title: 'URL Encoding',
    description: 'Decode this URL encoded flag: FLAG%7BURL%5FENCODED%7D',
    difficulty: 'Hard',
    points: 300,
    flag: 'FLAG{URL_ENCODED}',
    hint: 'URL decode the string (replace %7B with { and %7D with })',
    category: 'Web Security'
  },
  // Cryptography - Easy
  {
    id: 'crypto_easy',
    title: 'Simple Cipher',
    description: 'Shift each letter forward by 1: EKMF{FSZQUN_FKRQGD}',
    difficulty: 'Easy',
    points: 100,
    flag: 'FLAG{CRYPTO_CIPHER}',
    hint: 'A→B, B→C, C→D... shift each letter back by 1',
    category: 'Cryptography'
  },
  // Cryptography - Medium
  {
    id: 'crypto_medium',
    title: 'Number to Letters',
    description: 'Convert numbers to letters (A=1, B=2...): 6-12-1-7{3-18-25-16-20-15}',
    difficulty: 'Medium',
    points: 200,
    flag: 'FLAG{CRYPTO}',
    hint: 'F=6, L=12, A=1, G=7, C=3, R=18, Y=25, P=16, T=20, O=15',
    category: 'Cryptography'
  },
  // Cryptography - Hard
  {
    id: 'crypto_hard',
    title: 'Reverse and Decode',
    description: 'First reverse then decode from Base64: }NGISED_TPERYCNE{GALF → GALF{ENCRYPT_DESIGN}',
    difficulty: 'Hard',
    points: 300,
    flag: 'FLAG{ENCRYPT_DESIGN}',
    hint: 'Reverse the entire string first, then read normally',
    category: 'Cryptography'
  },
  // Network Security - Easy
  {
    id: 'network_easy',
    title: 'Port Knowledge',
    description: 'What is the standard port for HTTPS? Flag format: FLAG{PORT_NUMBER}',
    difficulty: 'Easy',
    points: 100,
    flag: 'FLAG{443}',
    hint: 'HTTPS uses port 443',
    category: 'Network Security'
  },
  // Network Security - Medium
  {
    id: 'network_medium',
    title: 'IP Class',
    description: 'What class is IP 192.168.1.1? Flag format: FLAG{CLASS_TYPE}',
    difficulty: 'Medium',
    points: 200,
    flag: 'FLAG{PRIVATE}',
    hint: '192.168.x.x addresses are private IP addresses',
    category: 'Network Security'
  },
  // Network Security - Hard
  {
    id: 'network_hard',
    title: 'Protocol Stack',
    description: 'Which layer does TCP operate in the OSI model? Flag format: FLAG{LAYER_NUMBER}',
    difficulty: 'Hard',
    points: 300,
    flag: 'FLAG{4}',
    hint: 'TCP is a transport layer protocol (Layer 4)',
    category: 'Network Security'
  }
];

const categoryIcons = {
  'Web Security': Globe,
  'Cryptography': Hash,
  'Network Security': Shield
};

const CTF = () => {
  const [submissions, setSubmissions] = useState<Record<string, string>>({});
  const [completedChallenges, setCompletedChallenges] = useState<Set<string>>(new Set());
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});
  const [userScore, setUserScore] = useState(0);
  const { toast } = useToast();

  // Load user progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('ctf_progress');
    const savedScore = localStorage.getItem('ctf_score');
    
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      setCompletedChallenges(new Set(progress));
    }
    
    if (savedScore) {
      setUserScore(parseInt(savedScore));
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (newCompleted: Set<string>, newScore: number) => {
    localStorage.setItem('ctf_progress', JSON.stringify([...newCompleted]));
    localStorage.setItem('ctf_score', newScore.toString());
  };

  const handleSubmission = (challengeId: string) => {
    const challenge = ctfChallenges.find(c => c.id === challengeId);
    const userAnswer = submissions[challengeId]?.toUpperCase().trim();
    
    if (challenge && userAnswer === challenge.flag) {
      const newCompleted = new Set([...completedChallenges, challengeId]);
      const newScore = userScore + challenge.points;
      
      setCompletedChallenges(newCompleted);
      setUserScore(newScore);
      saveProgress(newCompleted, newScore);
      
      toast({
        title: "🎉 Correct!",
        description: `You earned ${challenge.points} points!`,
      });
    } else {
      toast({
        title: "❌ Incorrect",
        description: "Try again! Check the hint if you need help.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (challengeId: string, value: string) => {
    setSubmissions(prev => ({ ...prev, [challengeId]: value }));
  };

  const toggleHint = (challengeId: string) => {
    setShowHints(prev => ({ ...prev, [challengeId]: !prev[challengeId] }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const categories = ['Web Security', 'Cryptography', 'Network Security'];
  const getChallengesByCategory = (category: string) => 
    ctfChallenges.filter(challenge => challenge.category === category);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Capture The Flag Challenges 🏁
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Test your cybersecurity skills with these progressive challenges. Each category has easy, medium, and hard levels!
        </p>
      </div>

      {/* Stats Dashboard */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
            <div className="text-2xl font-bold">{userScore}</div>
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
            <Flag className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold">{ctfChallenges.length - completedChallenges.size}</div>
            <div className="text-sm text-muted-foreground">Remaining</div>
          </CardContent>
        </Card>
      </div>

      {/* Categories displayed vertically */}
      <div className="space-y-12">
        {categories.map((category) => {
          const IconComponent = categoryIcons[category as keyof typeof categoryIcons];
          const categoryChallenges = getChallengesByCategory(category);
          
          return (
            <div key={category}>
              <div className="flex items-center gap-3 mb-6">
                <IconComponent className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                  {category}
                </h2>
                <Badge variant="outline" className="ml-auto">
                  {categoryChallenges.filter(c => completedChallenges.has(c.id)).length}/{categoryChallenges.length} Complete
                </Badge>
              </div>
              
              <div className="grid lg:grid-cols-1 xl:grid-cols-3 gap-6">
                {categoryChallenges.map((challenge) => (
                  <Card key={challenge.id} className="cyber-border">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Flag className="h-5 w-5 text-primary" />
                          <CardTitle className="text-lg">{challenge.title}</CardTitle>
                          {completedChallenges.has(challenge.id) && (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={`${getDifficultyColor(challenge.difficulty)} text-white`}>
                          {challenge.difficulty}
                        </Badge>
                        <Badge variant="outline">
                          {challenge.points} pts
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Challenge:</h4>
                        <p className="text-sm bg-muted p-3 rounded-lg font-mono">
                          {challenge.description}
                        </p>
                      </div>

                      {showHints[challenge.id] && (
                        <div>
                          <h4 className="font-medium mb-2">💡 Hint:</h4>
                          <p className="text-sm text-muted-foreground bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                            {challenge.hint}
                          </p>
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <Input
                            placeholder="Enter flag here..."
                            value={submissions[challenge.id] || ''}
                            onChange={(e) => handleInputChange(challenge.id, e.target.value)}
                            disabled={completedChallenges.has(challenge.id)}
                            className="font-mono"
                          />
                          <Button 
                            onClick={() => handleSubmission(challenge.id)}
                            disabled={completedChallenges.has(challenge.id) || !submissions[challenge.id]?.trim()}
                            className="shrink-0"
                          >
                            {completedChallenges.has(challenge.id) ? 'Completed' : 'Submit'}
                          </Button>
                        </div>
                        
                        <div className="flex justify-between">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleHint(challenge.id)}
                            className="text-xs"
                          >
                            {showHints[challenge.id] ? 'Hide Hint' : 'Show Hint'}
                          </Button>
                          <div className="text-xs text-muted-foreground">
                            Flag format: FLAG{"{CONTENT}"}
                          </div>
                        </div>
                      </div>

                      {completedChallenges.has(challenge.id) && (
                        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                          <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                            ✅ Challenge completed! You earned {challenge.points} points.
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress Summary */}
      {completedChallenges.size > 0 && (
        <Card className="cyber-border bg-gradient-card">
          <CardHeader>
            <CardTitle className="text-center">Your Progress 🎯</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-3xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
              {Math.round((completedChallenges.size / ctfChallenges.length) * 100)}% Complete
            </div>
            <p className="text-muted-foreground">
              You've completed {completedChallenges.size} out of {ctfChallenges.length} challenges
            </p>
            {completedChallenges.size === ctfChallenges.length && (
              <div className="text-lg text-green-600 font-medium">
                🏆 Congratulations! You've completed all CTF challenges!
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CTF;