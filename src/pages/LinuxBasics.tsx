import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Terminal, Copy, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface LinuxCommand {
  command: string;
  description: string;
  syntax: string;
  example: string;
  usage: string;
  difficulty: 'Beginner' | 'Intermediate';
}

const linuxCommands: LinuxCommand[] = [
  {
    command: 'ls',
    description: 'List directory contents. Essential for navigating and viewing files.',
    syntax: 'ls [options] [directory]',
    example: 'ls -la /home/user',
    usage: 'Shows all files (including hidden) with detailed information in the /home/user directory.',
    difficulty: 'Beginner'
  },
  {
    command: 'cd',
    description: 'Change directory. Navigate through the file system structure.',
    syntax: 'cd [directory]',
    example: 'cd /var/log',
    usage: 'Changes to the /var/log directory where system logs are typically stored.',
    difficulty: 'Beginner'
  },
  {
    command: 'pwd',
    description: 'Print working directory. Shows your current location in the file system.',
    syntax: 'pwd',
    example: 'pwd',
    usage: 'Displays the full path of the current directory you are in.',
    difficulty: 'Beginner'
  },
  {
    command: 'cat',
    description: 'Display file contents. Useful for reading configuration files and logs.',
    syntax: 'cat [file]',
    example: 'cat /etc/passwd',
    usage: 'Displays the contents of the passwd file, showing user account information.',
    difficulty: 'Beginner'
  },
  {
    command: 'grep',
    description: 'Search text patterns in files. Critical for log analysis and finding information.',
    syntax: 'grep [options] pattern [file]',
    example: 'grep "error" /var/log/syslog',
    usage: 'Searches for lines containing "error" in the system log file.',
    difficulty: 'Intermediate'
  },
  {
    command: 'ps',
    description: 'Display running processes. Essential for monitoring system activity.',
    syntax: 'ps [options]',
    example: 'ps aux',
    usage: 'Shows all running processes with detailed information including CPU and memory usage.',
    difficulty: 'Beginner'
  },
  {
    command: 'netstat',
    description: 'Display network connections and listening ports. Crucial for network security.',
    syntax: 'netstat [options]',
    example: 'netstat -tuln',
    usage: 'Shows all TCP and UDP listening ports with numerical addresses.',
    difficulty: 'Intermediate'
  },
  {
    command: 'chmod',
    description: 'Change file permissions. Critical for system security and access control.',
    syntax: 'chmod [permissions] [file]',
    example: 'chmod 755 script.sh',
    usage: 'Sets read, write, execute for owner; read and execute for group and others.',
    difficulty: 'Intermediate'
  },
  {
    command: 'find',
    description: 'Search for files and directories. Powerful tool for locating specific files.',
    syntax: 'find [path] [expression]',
    example: 'find /home -name "*.log"',
    usage: 'Searches for all files with .log extension in the /home directory and subdirectories.',
    difficulty: 'Intermediate'
  },
  {
    command: 'tail',
    description: 'Display last lines of a file. Perfect for monitoring log files in real-time.',
    syntax: 'tail [options] [file]',
    example: 'tail -f /var/log/auth.log',
    usage: 'Continuously displays new lines added to the authentication log file.',
    difficulty: 'Beginner'
  }
];

const LinuxBasics = () => {
  const [copiedCommands, setCopiedCommands] = useState<Set<string>>(new Set());

  const copyToClipboard = async (text: string, command: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCommands(prev => new Set([...prev, command]));
      setTimeout(() => {
        setCopiedCommands(prev => {
          const newSet = new Set(prev);
          newSet.delete(command);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    return difficulty === 'Beginner' ? 'bg-green-500' : 'bg-yellow-500';
  };

  const beginnerCommands = linuxCommands.filter(cmd => cmd.difficulty === 'Beginner');
  const intermediateCommands = linuxCommands.filter(cmd => cmd.difficulty === 'Intermediate');

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Linux Basics for Cybersecurity 🐧
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Master essential Linux commands that every cybersecurity professional should know.
        </p>
      </div>

      {/* Introduction */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Terminal className="h-6 w-6 text-primary" />
            Why Linux for Cybersecurity?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-semibold">Server Dominance</h4>
              <p className="text-muted-foreground">
                Most web servers, cloud infrastructure, and enterprise systems run on Linux, making it essential for security professionals.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Security Tools</h4>
              <p className="text-muted-foreground">
                Many cybersecurity tools and frameworks are built for Linux environments, including penetration testing distributions.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Command Line Power</h4>
              <p className="text-muted-foreground">
                The command line interface provides powerful capabilities for automation, scripting, and system analysis.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Beginner Commands */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Beginner Commands</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {beginnerCommands.map((cmd, index) => (
            <Card key={index} className="cyber-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Terminal className="h-5 w-5 text-primary" />
                    {cmd.command}
                  </CardTitle>
                  <Badge className={`${getDifficultyColor(cmd.difficulty)} text-white`}>
                    {cmd.difficulty}
                  </Badge>
                </div>
                <CardDescription>{cmd.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Syntax:</h4>
                  <div className="bg-muted p-3 rounded-lg font-mono text-sm relative group">
                    <code>{cmd.syntax}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyToClipboard(cmd.syntax, cmd.command + '_syntax')}
                    >
                      {copiedCommands.has(cmd.command + '_syntax') ? (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm mb-2">Example:</h4>
                  <div className="bg-cyber-dark text-green-400 p-3 rounded-lg font-mono text-sm relative group">
                    <code>$ {cmd.example}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-green-400 hover:text-green-300"
                      onClick={() => copyToClipboard(cmd.example, cmd.command + '_example')}
                    >
                      {copiedCommands.has(cmd.command + '_example') ? (
                        <CheckCircle className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm mb-2">Usage:</h4>
                  <p className="text-sm text-muted-foreground">{cmd.usage}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Intermediate Commands */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Intermediate Commands</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {intermediateCommands.map((cmd, index) => (
            <Card key={index} className="cyber-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Terminal className="h-5 w-5 text-primary" />
                    {cmd.command}
                  </CardTitle>
                  <Badge className={`${getDifficultyColor(cmd.difficulty)} text-white`}>
                    {cmd.difficulty}
                  </Badge>
                </div>
                <CardDescription>{cmd.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Syntax:</h4>
                  <div className="bg-muted p-3 rounded-lg font-mono text-sm relative group">
                    <code>{cmd.syntax}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => copyToClipboard(cmd.syntax, cmd.command + '_syntax')}
                    >
                      {copiedCommands.has(cmd.command + '_syntax') ? (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm mb-2">Example:</h4>
                  <div className="bg-cyber-dark text-green-400 p-3 rounded-lg font-mono text-sm relative group">
                    <code>$ {cmd.example}</code>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-green-400 hover:text-green-300"
                      onClick={() => copyToClipboard(cmd.example, cmd.command + '_example')}
                    >
                      {copiedCommands.has(cmd.command + '_example') ? (
                        <CheckCircle className="h-3 w-3" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm mb-2">Usage:</h4>
                  <p className="text-sm text-muted-foreground">{cmd.usage}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Tips */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle>Pro Tips for Linux Command Line</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-3">
              <h4 className="font-semibold">Navigation Tips</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Use Tab key for auto-completion of commands and file names
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Use Up/Down arrow keys to navigate command history
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Use 'history' command to see all previous commands
                </li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold">Security Best Practices</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Always verify file permissions before executing scripts
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Use 'sudo' carefully and only when necessary
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  Regularly monitor system logs for suspicious activity
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LinuxBasics;