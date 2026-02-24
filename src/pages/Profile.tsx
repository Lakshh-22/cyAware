import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trophy, Target, Brain, Shield, Calendar, Clock, Edit2, Save } from 'lucide-react';
import { useState, useEffect } from 'react';

const Profile = () => {
  const [username, setUsername] = useState(localStorage.getItem('username') || 'Current User');
  const [isEditing, setIsEditing] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);

  // Get user stats from localStorage
  const userStats = {
    totalPoints: parseInt(localStorage.getItem('ctf_score') || '0') + 
                 parseInt(localStorage.getItem('quiz_score') || '0') + 
                 parseInt(localStorage.getItem('linux_score') || '0') +
                 parseInt(localStorage.getItem('attacks_score') || '0'),
    ctfCompleted: JSON.parse(localStorage.getItem('ctf_progress') || '[]').length,
    quizzesCompleted: JSON.parse(localStorage.getItem('quiz_progress') || '[]').length,
    attacksLearned: parseInt(localStorage.getItem('attacks_learned') || '0'),
    joinDate: localStorage.getItem('join_date') || new Date().toISOString().split('T')[0],
    lastActive: new Date().toISOString().split('T')[0]
  };

  // Calculate level based on total points
  const getLevel = (points: number) => {
    if (points >= 1000) return { name: 'Expert', progress: 100 };
    if (points >= 500) return { name: 'Advanced', progress: (points - 500) / 500 * 100 };
    if (points >= 200) return { name: 'Intermediate', progress: (points - 200) / 300 * 100 };
    return { name: 'Beginner', progress: points / 200 * 100 };
  };

  const currentLevel = getLevel(userStats.totalPoints);

  const handleSaveUsername = () => {
    setUsername(tempUsername);
    localStorage.setItem('username', tempUsername);
    setIsEditing(false);
  };

  const achievements = [
    { name: 'First Steps', description: 'Complete your first quiz', earned: userStats.quizzesCompleted > 0 },
    { name: 'CTF Rookie', description: 'Solve your first CTF challenge', earned: userStats.ctfCompleted > 0 },
    { name: 'Quick Learner', description: 'Earn 100 points', earned: userStats.totalPoints >= 100 },
    { name: 'Rising Star', description: 'Earn 500 points', earned: userStats.totalPoints >= 500 },
    { name: 'Elite Defender', description: 'Earn 1000 points', earned: userStats.totalPoints >= 1000 },
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric',
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Your Profile 👤
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Track your progress and customize your cybersecurity learning experience
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="cyber-border">
            <CardHeader className="text-center">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarFallback className="text-2xl bg-gradient-cyber text-white">
                  {username.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              {isEditing ? (
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={tempUsername}
                    onChange={(e) => setTempUsername(e.target.value)}
                    className="text-center"
                  />
                  <div className="flex gap-2 justify-center">
                    <Button size="sm" onClick={handleSaveUsername}>
                      <Save className="h-4 w-4 mr-1" />
                      Save
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <CardTitle className="text-2xl">{username}</CardTitle>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={() => setIsEditing(true)}
                    className="text-muted-foreground"
                  >
                    <Edit2 className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              )}

              <Badge className="bg-gradient-cyber text-white">
                {currentLevel.name}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Level Progress</span>
                  <span>{Math.round(currentLevel.progress)}%</span>
                </div>
                <Progress value={currentLevel.progress} className="h-2" />
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined: {formatDate(userStats.joinDate)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Last active: {formatDate(userStats.lastActive)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="cyber-border">
            <CardHeader>
              <CardTitle className="text-lg">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  <span>Total Points</span>
                </div>
                <span className="font-bold">{userStats.totalPoints.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  <span>CTF Solved</span>
                </div>
                <span className="font-bold">{userStats.ctfCompleted}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-green-500" />
                  <span>Quizzes Done</span>
                </div>
                <span className="font-bold">{userStats.quizzesCompleted}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-500" />
                  <span>Attacks Learned</span>
                </div>
                <span className="font-bold">{userStats.attacksLearned}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Overview */}
          <Card className="cyber-border">
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
              <CardDescription>Your journey through cybersecurity topics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {userStats.ctfCompleted}
                  </div>
                  <div className="text-sm text-muted-foreground">CTF Challenges</div>
                  <div className="text-xs text-blue-600 mt-1">+50 points each</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {userStats.quizzesCompleted}
                  </div>
                  <div className="text-sm text-muted-foreground">Quizzes Completed</div>
                  <div className="text-xs text-green-600 mt-1">+20 points each</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {userStats.attacksLearned}
                  </div>
                  <div className="text-sm text-muted-foreground">Attacks Studied</div>
                  <div className="text-xs text-purple-600 mt-1">+10 points each</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="cyber-border">
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Unlock badges as you progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index} 
                    className={`p-4 rounded-lg border-2 transition-all ${
                      achievement.earned 
                        ? 'border-primary bg-primary/5' 
                        : 'border-muted bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          achievement.earned 
                            ? 'bg-gradient-cyber text-white' 
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <Trophy className="h-6 w-6" />
                      </div>
                      <div>
                        <div className={`font-semibold ${achievement.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {achievement.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {achievement.description}
                        </div>
                        {achievement.earned && (
                          <Badge variant="outline" className="mt-1 text-xs">
                            Unlocked
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;