import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Send, Bot, User, Lightbulb, Shield, AlertTriangle } from 'lucide-react';

interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI cybersecurity assistant. I can help you with security questions, explain concepts, and provide guidance on best practices. What would you like to know?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    // Security topics
    if (message.includes('password') || message.includes('authentication') || message.includes('2fa') || message.includes('mfa')) {
      return 'Strong passwords should be at least 12 characters long and include uppercase, lowercase, numbers, and special characters. Consider using a password manager and enable two-factor authentication whenever possible. Never reuse passwords across multiple accounts!';
    }
    
    if (message.includes('phishing') || message.includes('email') || message.includes('scam')) {
      return 'Phishing attacks try to steal your credentials by impersonating trusted organizations. Always verify sender addresses, look for spelling errors, hover over links to check URLs, and never enter sensitive information from email links. When in doubt, navigate to the official website directly.';
    }
    
    if (message.includes('malware') || message.includes('virus') || message.includes('ransomware') || message.includes('trojan')) {
      return 'Protect against malware by keeping your software updated, using reputable antivirus software, avoiding suspicious downloads, and being cautious with email attachments. Regular system scans and backups are essential for security.';
    }
    
    if (message.includes('firewall') || message.includes('network') || message.includes('router')) {
      return 'Firewalls act as a barrier between your network and potential threats. They monitor incoming and outgoing traffic based on security rules. Configure your firewall to block unnecessary ports and services while allowing legitimate traffic.';
    }
    
    if (message.includes('social engineering') || message.includes('manipulation') || message.includes('pretexting')) {
      return 'Social engineering exploits human psychology rather than technical vulnerabilities. Stay vigilant against pretexting, baiting, quid pro quo, and tailgating attacks. Verify identities independently and follow your organization\'s security protocols.';
    }
    
    if (message.includes('backup') || message.includes('recovery') || message.includes('disaster')) {
      return 'Follow the 3-2-1 backup rule: 3 copies of your data, on 2 different media types, with 1 copy stored offsite. Test your backups regularly and ensure they\'re not connected to your main network to protect against ransomware.';
    }
    
    if (message.includes('update') || message.includes('patch') || message.includes('vulnerability')) {
      return 'Keep all software updated! Security patches fix known vulnerabilities that attackers often exploit. Enable automatic updates when possible, prioritize critical security updates, and maintain an inventory of all your software and systems.';
    }
    
    if (message.includes('wifi') || message.includes('wireless') || message.includes('wpa') || message.includes('encryption')) {
      return 'Secure your WiFi with WPA3 encryption, change default passwords, hide your SSID if needed, and avoid public WiFi for sensitive activities. Use a VPN when connecting to untrusted networks for added protection.';
    }
    
    // Attack types
    if (message.includes('ddos') || message.includes('denial of service')) {
      return 'DDoS attacks flood systems with traffic to make them unavailable. Protect with DDoS mitigation services, CDNs, rate limiting, and maintain redundant infrastructure. Monitor traffic patterns for early detection.';
    }
    
    if (message.includes('sql injection') || message.includes('sqli')) {
      return 'SQL injection attacks exploit database vulnerabilities. Prevent them with parameterized queries, input validation, least privilege principles, and regular security testing. Never trust user input directly in database queries.';
    }
    
    if (message.includes('xss') || message.includes('cross-site scripting')) {
      return 'XSS attacks inject malicious scripts into web pages. Prevent with input validation, output encoding, Content Security Policy headers, and sanitizing user inputs. Always validate both client and server-side.';
    }
    
    if (message.includes('mitm') || message.includes('man in the middle')) {
      return 'Man-in-the-middle attacks intercept communications. Protect with HTTPS, certificate pinning, avoiding public WiFi for sensitive tasks, using VPNs, and verifying SSL certificates carefully.';
    }
    
    // Cryptography
    if (message.includes('encryption') || message.includes('cryptography') || message.includes('aes') || message.includes('rsa')) {
      return 'Encryption protects data by converting it into unreadable format. Use strong encryption algorithms like AES-256, implement proper key management, use HTTPS for web traffic, and encrypt sensitive data at rest and in transit.';
    }
    
    if (message.includes('hash') || message.includes('hashing') || message.includes('sha') || message.includes('md5')) {
      return 'Hashing creates fixed-size fingerprints of data. Use secure algorithms like SHA-256 or SHA-3, avoid MD5 and SHA-1 for security purposes. Hash passwords with salt and use bcrypt or Argon2 for password storage.';
    }
    
    // Privacy and compliance
    if (message.includes('gdpr') || message.includes('privacy') || message.includes('data protection')) {
      return 'Data privacy laws like GDPR require protecting personal information. Implement data minimization, get consent for data collection, provide data access/deletion rights, and conduct privacy impact assessments.';
    }
    
    if (message.includes('compliance') || message.includes('regulation') || message.includes('audit')) {
      return 'Security compliance requires following industry standards and regulations. Common frameworks include ISO 27001, NIST, SOC 2, and PCI DSS. Regular audits and documentation are essential for maintaining compliance.';
    }
    
    // Incident response
    if (message.includes('incident') || message.includes('breach') || message.includes('response')) {
      return 'Incident response involves detecting, containing, and recovering from security breaches. Have a documented plan, train your team, preserve evidence, communicate appropriately, and conduct post-incident reviews to improve security.';
    }
    
    // Mobile security
    if (message.includes('mobile') || message.includes('smartphone') || message.includes('app security')) {
      return 'Mobile security requires keeping devices updated, using app stores, enabling device locks, avoiding public WiFi for sensitive tasks, and using mobile device management for business devices.';
    }
    
    // Cloud security
    if (message.includes('cloud') || message.includes('aws') || message.includes('azure') || message.includes('saas')) {
      return 'Cloud security involves shared responsibility between provider and customer. Use identity management, encrypt data, monitor access logs, configure security groups properly, and understand your cloud provider\'s security features.';
    }
    
    // General greetings and thanks
    if (message.includes('hello') || message.includes('hi') || message.includes('help')) {
      return 'Hello! I\'m here to help with cybersecurity questions. You can ask me about passwords, phishing, malware, network security, encryption, compliance, incident response, or any other security topics you\'re curious about!';
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re welcome! Stay secure and feel free to ask if you have more questions about cybersecurity!';
    }
    
    // Default responses for unrecognized topics
    const defaultResponses = [
      'That\'s an interesting cybersecurity question! Could you be more specific? I can help with topics like network security, malware protection, encryption, incident response, compliance, and more.',
      'Great question! I\'m knowledgeable about various cybersecurity topics including password security, phishing prevention, secure coding, risk management, and security frameworks. What specific area would you like to explore?',
      'I\'d love to help with that cybersecurity topic! I can provide guidance on threat prevention, security controls, vulnerability management, privacy protection, and security best practices. Could you clarify what you\'re looking for?',
      'Security is a broad field! I can assist with questions about data protection, access controls, security monitoring, compliance requirements, and threat mitigation strategies. What particular aspect interests you most?'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: getBotResponse(newMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const quickQuestions = [
    'How do I create a strong password?',
    'What is phishing and how do I avoid it?',
    'How can I protect against malware?',
    'What are cybersecurity best practices?'
  ];

  const handleQuickQuestion = (question: string) => {
    setNewMessage(question);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
            AI Security Assistant 🤖
          </h1>
          <p className="text-lg text-muted-foreground">
            Get instant answers to your cybersecurity questions from our AI assistant
          </p>
        </div>

        <Card className="cyber-border h-[600px] flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              Chat with AI Assistant
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className={msg.sender === 'bot' ? 'bg-primary text-primary-foreground' : 'bg-gradient-cyber text-white'}>
                        {msg.sender === 'bot' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`flex-1 space-y-1 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                      <div className={`text-sm ${msg.sender === 'bot' ? 'bg-muted/50' : 'bg-primary text-primary-foreground'} rounded-lg p-3 inline-block max-w-[85%]`}>
                        {msg.content}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {msg.timestamp.toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
            
            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="p-4 border-t border-b bg-muted/30">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Quick Questions:</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-auto p-2 text-left justify-start"
                      onClick={() => handleQuickQuestion(question)}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me about cybersecurity..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim() || isTyping}
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Tips */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <Card className="cyber-border">
            <CardContent className="p-4 text-center">
              <Shield className="h-8 w-8 mx-auto mb-2 text-green-500" />
              <h3 className="font-semibold mb-1">Security First</h3>
              <p className="text-xs text-muted-foreground">Always verify before you trust</p>
            </CardContent>
          </Card>
          <Card className="cyber-border">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
              <h3 className="font-semibold mb-1">Stay Vigilant</h3>
              <p className="text-xs text-muted-foreground">Threats evolve constantly</p>
            </CardContent>
          </Card>
          <Card className="cyber-border">
            <CardContent className="p-4 text-center">
              <Bot className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h3 className="font-semibold mb-1">Keep Learning</h3>
              <p className="text-xs text-muted-foreground">Knowledge is your best defense</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;