import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Medal, Award, Target, Brain, Shield } from 'lucide-react';

interface LeaderboardEntry {
  id: string;
  username: string;
  avatar?: string;
  totalPoints: number;
  level: string;
  ctfCompleted: number;
  quizzesCompleted: number;
  attacksLearned: number;
  joinDate: string;
  lastActive: string;
  rank: number;
}

// Generate leaderboard data with current user and dummy users
const generateLeaderboardData = (): LeaderboardEntry[] => {
  const currentUserPoints = parseInt(localStorage.getItem('ctf_score') || '0') + 
                           parseInt(localStorage.getItem('quiz_score') || '0') + 
                           parseInt(localStorage.getItem('linux_score') || '0');
  const currentUsername = localStorage.getItem('username') || 'Guest User';
  
  const getLevel = (points: number) => {
    if (points >= 1000) return 'Expert';
    if (points >= 500) return 'Advanced';
    if (points >= 200) return 'Intermediate';
    return 'Beginner';
  };

  const dummyUsers = [
    { username: 'CyberNinja', points: 1250, ctf: 15, quiz: 12, attacks: 8 },
    { username: 'SecurityPro', points: 980, ctf: 12, quiz: 10, attacks: 6 },
    { username: 'HackerGuard', points: 750, ctf: 10, quiz: 8, attacks: 5 },
    { username: 'DefenseExpert', points: 620, ctf: 8, quiz: 7, attacks: 4 },
    { username: 'CodeBreaker', points: 450, ctf: 6, quiz: 6, attacks: 3 },
    { username: 'FirewallMaster', points: 380, ctf: 5, quiz: 5, attacks: 3 },
    { username: 'CryptoCracker', points: 290, ctf: 4, quiz: 4, attacks: 2 },
    { username: 'NetSecAnalyst', points: 220, ctf: 3, quiz: 3, attacks: 2 },
  ];

  const allUsers = [
    {
      id: 'current',
      username: currentUsername,
      totalPoints: currentUserPoints,
      level: getLevel(currentUserPoints),
      ctfCompleted: JSON.parse(localStorage.getItem('ctf_progress') || '[]').length,
      quizzesCompleted: JSON.parse(localStorage.getItem('quiz_progress') || '[]').length,
      attacksLearned: parseInt(localStorage.getItem('attacks_learned') || '0'),
      joinDate: localStorage.getItem('join_date') || new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString().split('T')[0],
      rank: 1
    },
    ...dummyUsers.map((user, index) => ({
      id: (index + 2).toString(),
      username: user.username,
      totalPoints: user.points,
      level: getLevel(user.points),
      ctfCompleted: user.ctf,
      quizzesCompleted: user.quiz,
      attacksLearned: user.attacks,
      joinDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastActive: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      rank: index + 2
    }))
  ];

  // Sort by points and assign ranks
  allUsers.sort((a, b) => b.totalPoints - a.totalPoints);
  allUsers.forEach((user, index) => {
    user.rank = index + 1;
  });

  return allUsers;
};

const leaderboardData = generateLeaderboardData();

const Leaderboard = () => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-600" />;
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-purple-500 text-white';
      case 'Advanced':
        return 'bg-blue-500 text-white';
      case 'Intermediate':
        return 'bg-green-500 text-white';
      case 'Beginner':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getInitials = (username: string) => {
    return username.slice(0, 2).toUpperCase();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const topThree = leaderboardData.slice(0, 3);
  const remainingUsers = leaderboardData.slice(3);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Leaderboard 🏆
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          See how you stack up against other cybersecurity learners. Earn points by completing challenges!
        </p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {topThree.map((user, index) => (
          <Card 
            key={user.id} 
            className={`cyber-border ${index === 0 ? 'order-2 md:order-1 transform md:scale-110 md:-translate-y-4' : 
                       index === 1 ? 'order-1 md:order-2' : 'order-3'}`}
          >
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                {getRankIcon(user.rank)}
              </div>
              <Avatar className="w-16 h-16 mx-auto mb-3">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-lg bg-gradient-cyber text-white">
                  {getInitials(user.username)}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl">{user.username}</CardTitle>
              <CardDescription>
                <Badge className={getLevelColor(user.level)}>
                  {user.level}
                </Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-3">
              <div className="text-3xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                {user.totalPoints.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Points</div>
              
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="p-2 rounded bg-muted">
                  <div className="font-medium">{user.ctfCompleted}</div>
                  <div className="text-muted-foreground">CTF</div>
                </div>
                <div className="p-2 rounded bg-muted">
                  <div className="font-medium">{user.quizzesCompleted}</div>
                  <div className="text-muted-foreground">Quiz</div>
                </div>
                <div className="p-2 rounded bg-muted">
                  <div className="font-medium">{user.attacksLearned}</div>
                  <div className="text-muted-foreground">Learn</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            Full Leaderboard
          </CardTitle>
          <CardDescription>
            Complete ranking of all CyAware learners
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leaderboardData.map((user) => (
              <div 
                key={user.id} 
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8">
                    {getRankIcon(user.rank)}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="bg-gradient-cyber text-white text-sm">
                      {getInitials(user.username)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user.username}</div>
                    <div className="flex items-center gap-2">
                      <Badge className={getLevelColor(user.level)}>
                        {user.level}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        Last active: {formatDate(user.lastActive)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-1">
                    <Target className="h-4 w-4 text-blue-500" />
                    <span>{user.ctfCompleted} CTF</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Brain className="h-4 w-4 text-green-500" />
                    <span>{user.quizzesCompleted} Quiz</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-4 w-4 text-red-500" />
                    <span>{user.attacksLearned} Learn</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
                    {user.totalPoints.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">points</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle>Community Stats</CardTitle>
          <CardDescription>
            Overall statistics from the CyAware learning community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <div className="text-2xl font-bold text-blue-600">
                {leaderboardData.length}
              </div>
              <div className="text-sm text-muted-foreground">Active Learners</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
              <div className="text-2xl font-bold text-green-600">
                {leaderboardData.reduce((sum, user) => sum + user.ctfCompleted, 0)}
              </div>
              <div className="text-sm text-muted-foreground">CTF Completed</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <div className="text-2xl font-bold text-purple-600">
                {leaderboardData.reduce((sum, user) => sum + user.quizzesCompleted, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Quizzes Taken</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(leaderboardData.reduce((sum, user) => sum + user.totalPoints, 0) / leaderboardData.length)}
              </div>
              <div className="text-sm text-muted-foreground">Avg Points</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard;