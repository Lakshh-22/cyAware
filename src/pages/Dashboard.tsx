import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Target, Brain, Lock, Newspaper, Trophy, MessageCircle, BookOpen, Terminal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  // Get real user stats from localStorage
  const userStats = {
    attacksLearned: parseInt(localStorage.getItem('attacks_learned') || '0'),
    quizzesCompleted: JSON.parse(localStorage.getItem('quiz_progress') || '[]').length,
    totalPoints: parseInt(localStorage.getItem('ctf_score') || '0') + 
                 parseInt(localStorage.getItem('quiz_score') || '0') + 
                 parseInt(localStorage.getItem('linux_score') || '0') +
                 parseInt(localStorage.getItem('attacks_score') || '0'),
    ctfCompleted: JSON.parse(localStorage.getItem('ctf_progress') || '[]').length
  };

  // Calculate skill level based on total points
  const getSkillLevel = (points: number) => {
    if (points >= 1000) return 'Expert';
    if (points >= 500) return 'Advanced';
    if (points >= 200) return 'Intermediate';
    return 'Beginner';
  };

  const quickStats = [
    { icon: Target, label: 'Attacks Learned', value: userStats.attacksLearned.toString(), color: 'text-red-500' },
    { icon: Brain, label: 'Quizzes Completed', value: userStats.quizzesCompleted.toString(), color: 'text-blue-500' },
    { icon: Trophy, label: 'Points Earned', value: userStats.totalPoints.toLocaleString(), color: 'text-yellow-500' },
    { icon: Shield, label: 'Skill Level', value: getSkillLevel(userStats.totalPoints), color: 'text-green-500' },
  ];

  const featureCards = [
    {
      title: 'Cyber Attacks',
      description: 'Learn about different attack types and prevention methods',
      icon: Target,
      link: '/attacks',
      gradient: 'from-red-500 to-red-600'
    },
    {
      title: 'Security Quiz',
      description: 'Test your cybersecurity knowledge with interactive quizzes',
      icon: Brain,
      link: '/quiz',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'CTF Challenges',
      description: 'Solve capture-the-flag challenges to earn points',
      icon: Trophy,
      link: '/ctf',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Password Security',
      description: 'Master password security and test password strength',
      icon: Lock,
      link: '/password-security',
      gradient: 'from-green-500 to-green-600'
    },
    {
      title: 'Cyber News',
      description: 'Stay updated with the latest cybersecurity news',
      icon: Newspaper,
      link: '/cyber-news',
      gradient: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Learning Courses',
      description: 'Structured courses from top cybersecurity providers',
      icon: BookOpen,
      link: '/courses',
      gradient: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Welcome to CyAware! 🛡️
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Master cybersecurity through interactive learning, challenges, and real-world scenarios. 
          Build your defense skills while earning points and climbing the leaderboard!
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="cyber-border">
            <CardContent className="p-6 text-center">
              <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cybersecurity Overview */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            Cybersecurity Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg mb-2">What is Cybersecurity?</h3>
              <p className="text-muted-foreground">
                Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. 
                It involves implementing technologies, processes, and controls to defend against cyber threats.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Why It's Important</h3>
              <p className="text-muted-foreground">
                With increasing digitalization, protecting sensitive data and maintaining privacy has become crucial. 
                Cyber attacks can cause financial losses, data breaches, and damage to reputation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">The Growing Need</h3>
              <p className="text-muted-foreground">
                Cyber threats are evolving rapidly. Organizations need skilled professionals who can identify 
                vulnerabilities, respond to incidents, and implement robust security measures.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Career Advantages</h3>
              <p className="text-muted-foreground">
                High demand for cybersecurity professionals means excellent job prospects, competitive salaries, 
                and opportunities to work in diverse industries while making a meaningful impact.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureCards.map((card, index) => (
          <Card key={index} className="cyber-border hover:shadow-glow transition-all duration-300 group">
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl">{card.title}</CardTitle>
              <CardDescription>{card.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full group/btn">
                <Link to={card.link}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Access */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <MessageCircle className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Community Chat</h3>
            <Button asChild variant="outline" size="sm">
              <Link to="/chat">Join Chat</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Leaderboard</h3>
            <Button asChild variant="outline" size="sm">
              <Link to="/leaderboard">View Rankings</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="cyber-border">
          <CardContent className="p-6 text-center">
            <Terminal className="h-8 w-8 mx-auto mb-3 text-primary" />
            <h3 className="font-semibold mb-2">Linux Basics</h3>
            <Button asChild variant="outline" size="sm">
              <Link to="/linux-basics">Learn Commands</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;