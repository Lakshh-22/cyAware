import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Lock, Eye, EyeOff, Shield, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PasswordStrength {
  score: number;
  feedback: string[];
  suggestions: string[];
  color: string;
  label: string;
  crackTime: string;
}

const PasswordSecurity = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState<PasswordStrength>({
    score: 0,
    feedback: [],
    suggestions: [],
    color: 'text-gray-500',
    label: 'No password',
    crackTime: 'Instantly'
  });

  const securityTips = [
    {
      icon: Shield,
      title: 'Use a Password Manager',
      description: 'Let a password manager generate and store unique passwords for all your accounts.',
      color: 'text-blue-500'
    },
    {
      icon: Lock,
      title: 'Enable Two-Factor Authentication',
      description: 'Add an extra layer of security with 2FA wherever possible.',
      color: 'text-green-500'
    },
    {
      icon: AlertTriangle,
      title: 'Avoid Personal Information',
      description: "Don't use birthdays, names, or other easily guessable information.",
      color: 'text-yellow-500'
    },
    {
      icon: CheckCircle,
      title: 'Regular Updates',
      description: 'Change passwords regularly, especially for sensitive accounts.',
      color: 'text-purple-500'
    }
  ];

  const analyzePassword = (pwd: string): PasswordStrength => {
    if (!pwd) {
      return {
        score: 0,
        feedback: [],
        suggestions: ['Enter a password to check its strength'],
        color: 'text-gray-500',
        label: 'No password',
        crackTime: 'Instantly'
      };
    }

    let score = 0;
    const feedback: string[] = [];
    const suggestions: string[] = [];

    // Length check
    if (pwd.length >= 12) {
      score += 25;
      feedback.push('Good length (12+ characters)');
    } else if (pwd.length >= 8) {
      score += 15;
      feedback.push('Adequate length (8+ characters)');
      suggestions.push('Consider using 12+ characters for better security');
    } else {
      suggestions.push('Use at least 8 characters');
    }

    // Character variety checks
    if (/[a-z]/.test(pwd)) {
      score += 5;
      feedback.push('Contains lowercase letters');
    } else {
      suggestions.push('Add lowercase letters');
    }

    if (/[A-Z]/.test(pwd)) {
      score += 5;
      feedback.push('Contains uppercase letters');
    } else {
      suggestions.push('Add uppercase letters');
    }

    if (/\d/.test(pwd)) {
      score += 5;
      feedback.push('Contains numbers');
    } else {
      suggestions.push('Add numbers');
    }

    if (/[^a-zA-Z0-9]/.test(pwd)) {
      score += 10;
      feedback.push('Contains special characters');
    } else {
      suggestions.push('Add special characters (!@#$%^&*)');
    }

    // Pattern checks
    if (!/(.)\1{2,}/.test(pwd)) {
      score += 10;
      feedback.push('No repeated characters');
    } else {
      suggestions.push('Avoid repeating characters');
    }

    if (!/123|abc|qwe|password|admin/i.test(pwd)) {
      score += 15;
      feedback.push('No common patterns detected');
    } else {
      suggestions.push('Avoid common patterns and words');
    }

    // Dictionary words (simple check)
    const commonWords = ['password', 'admin', 'user', 'login', 'welcome', 'cyaware'];
    const hasCommonWord = commonWords.some(word => pwd.toLowerCase().includes(word));
    if (!hasCommonWord) {
      score += 15;
      feedback.push('No common dictionary words');
    } else {
      suggestions.push('Avoid common dictionary words');
    }

    // Entropy bonus for mixed case and symbols
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd) && /\d/.test(pwd) && /[^a-zA-Z0-9]/.test(pwd)) {
      score += 10;
      feedback.push('Excellent character variety');
    }

    // Calculate crack time estimation
    const crackTime = calculateCrackTime(pwd);

    // Determine strength level
    let label: string;
    let color: string;

    if (score >= 80) {
      label = 'Very Strong';
      color = 'text-green-600';
    } else if (score >= 60) {
      label = 'Strong';
      color = 'text-green-500';
    } else if (score >= 40) {
      label = 'Medium';
      color = 'text-yellow-500';
    } else if (score >= 20) {
      label = 'Weak';
      color = 'text-orange-500';
    } else {
      label = 'Very Weak';
      color = 'text-red-500';
    }

    return {
      score: Math.min(score, 100),
      feedback,
      suggestions,
      color,
      label,
      crackTime
    };
  };

  const calculateCrackTime = (password: string): string => {
    let charset = 0;
    
    // Calculate character set size
    if (/[a-z]/.test(password)) charset += 26; // lowercase
    if (/[A-Z]/.test(password)) charset += 26; // uppercase  
    if (/\d/.test(password)) charset += 10;    // digits
    if (/[^a-zA-Z0-9]/.test(password)) charset += 32; // special chars
    
    if (charset === 0) return 'Instantly';
    
    // Calculate possible combinations (charset^length / 2 for average)
    const combinations = Math.pow(charset, password.length) / 2;
    
    // Assume 1 billion guesses per second (modern hardware)
    const guessesPerSecond = 1e9;
    const seconds = combinations / guessesPerSecond;
    
    // Convert to human readable time
    if (seconds < 1) return 'Instantly';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} years`;
    return 'Centuries';
  };

  useEffect(() => {
    setStrength(analyzePassword(password));
  }, [password]);

  const generatePassword = () => {
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const all = lowercase + uppercase + numbers + symbols;
    let result = '';
    
    // Ensure at least one character from each category
    result += lowercase[Math.floor(Math.random() * lowercase.length)];
    result += uppercase[Math.floor(Math.random() * uppercase.length)];
    result += numbers[Math.floor(Math.random() * numbers.length)];
    result += symbols[Math.floor(Math.random() * symbols.length)];
    
    // Fill the rest randomly
    for (let i = 4; i < 16; i++) {
      result += all[Math.floor(Math.random() * all.length)];
    }
    
    // Shuffle the result
    const shuffled = result.split('').sort(() => Math.random() - 0.5).join('');
    setPassword(shuffled);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Password Security Center 🔐
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Create strong passwords and learn best practices for password security.
        </p>
      </div>

      {/* Password Strength Checker */}
      <Card className="cyber-border max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-6 w-6 text-primary" />
            Password Strength Checker
          </CardTitle>
          <CardDescription>
            Test your password strength and get real-time feedback
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password to check its strength..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Password Strength:</span>
                <span className={`text-sm font-medium ${strength.color}`}>
                  {strength.label}
                </span>
              </div>
              <Progress value={strength.score} className="h-3" />
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">{strength.score}/100</span>
                <span className={`font-medium ${strength.score >= 60 ? 'text-green-600' : 'text-red-500'}`}>
                  Crack Time: {strength.crackTime}
                </span>
              </div>
            </div>

            <Button onClick={generatePassword} variant="outline" className="w-full">
              Generate Strong Password
            </Button>
          </div>

          {password && (
            <div className="space-y-4">
              {strength.feedback.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Strengths:
                  </h4>
                  <ul className="space-y-1">
                    {strength.feedback.map((item, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {strength.suggestions.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    Suggestions:
                  </h4>
                  <ul className="space-y-1">
                    {strength.suggestions.map((item, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                        <X className="h-3 w-3 text-yellow-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Tips */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Password Security Best Practices</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {securityTips.map((tip, index) => (
            <Card key={index} className="cyber-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className={`p-2 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20`}>
                    <tip.icon className={`h-6 w-6 ${tip.color}`} />
                  </div>
                  {tip.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Additional Security Info */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle>Why Password Security Matters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold">Identity Protection</h4>
              <p className="text-muted-foreground">
                Strong passwords are your first line of defense against identity theft and unauthorized access.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Data Security</h4>
              <p className="text-muted-foreground">
                Protect sensitive personal and professional information from cybercriminals and data breaches.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Financial Safety</h4>
              <p className="text-muted-foreground">
                Secure passwords help protect your financial accounts and prevent monetary losses from fraud.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PasswordSecurity;