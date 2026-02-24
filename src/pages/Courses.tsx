import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, Award, Star, ExternalLink, Users, CheckCircle } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  provider: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: 'Free' | 'Paid';
  certification: boolean;
  rating: number;
  enrolled: number;
  topics: string[];
  url: string;
  featured?: boolean;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Cybersecurity',
    provider: 'CyberEdu Academy',
    description: 'Learn the fundamentals of cybersecurity, including threat landscapes, risk management, and basic defense strategies.',
    duration: '6 weeks',
    level: 'Beginner',
    price: 'Free',
    certification: true,
    rating: 4.8,
    enrolled: 15420,
    topics: ['Security Fundamentals', 'Risk Assessment', 'Network Security', 'Incident Response'],
    url: '#',
    featured: true
  },
  {
    id: '2',
    title: 'Ethical Hacking & Penetration Testing',
    provider: 'SecureTech Institute',
    description: 'Master ethical hacking techniques and penetration testing methodologies used by cybersecurity professionals.',
    duration: '12 weeks',
    level: 'Advanced',
    price: 'Paid',
    certification: true,
    rating: 4.9,
    enrolled: 8930,
    topics: ['Penetration Testing', 'Vulnerability Assessment', 'Social Engineering', 'Exploit Development'],
    url: '#'
  },
  {
    id: '3',
    title: 'Network Security Essentials',
    provider: 'TechSafe Learning',
    description: 'Understand network protocols, security architectures, and how to protect network infrastructure.',
    duration: '8 weeks',
    level: 'Intermediate',
    price: 'Free',
    certification: false,
    rating: 4.6,
    enrolled: 12150,
    topics: ['Network Protocols', 'Firewalls', 'VPN', 'IDS/IPS'],
    url: '#'
  },
  {
    id: '4',
    title: 'Incident Response & Forensics',
    provider: 'Digital Detective Academy',
    description: 'Learn how to respond to security incidents and conduct digital forensics investigations.',
    duration: '10 weeks',
    level: 'Advanced',
    price: 'Paid',
    certification: true,
    rating: 4.7,
    enrolled: 5670,
    topics: ['Incident Response', 'Digital Forensics', 'Malware Analysis', 'Chain of Custody'],
    url: '#'
  },
  {
    id: '5',
    title: 'Cloud Security Fundamentals',
    provider: 'CloudSecure Training',
    description: 'Secure cloud environments and understand cloud-specific security challenges and solutions.',
    duration: '7 weeks',
    level: 'Intermediate',
    price: 'Paid',
    certification: true,
    rating: 4.5,
    enrolled: 9240,
    topics: ['AWS Security', 'Azure Security', 'Container Security', 'Identity Management'],
    url: '#'
  },
  {
    id: '6',
    title: 'Cryptography & Data Protection',
    provider: 'CryptoMaster University',
    description: 'Dive deep into cryptographic principles, algorithms, and their practical applications in cybersecurity.',
    duration: '9 weeks',
    level: 'Advanced',
    price: 'Free',
    certification: false,
    rating: 4.4,
    enrolled: 6780,
    topics: ['Symmetric Encryption', 'Public Key Cryptography', 'Hash Functions', 'Digital Signatures'],
    url: '#'
  }
];

const Courses = () => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriceColor = (price: string) => {
    return price === 'Free' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white';
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) 
            ? 'text-yellow-500 fill-current' 
            : i < rating 
              ? 'text-yellow-500 fill-current opacity-50' 
              : 'text-gray-300'
        }`}
      />
    ));
  };

  const featuredCourse = courses.find(course => course.featured);
  const regularCourses = courses.filter(course => !course.featured);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Cybersecurity Courses 📚
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Advance your cybersecurity skills with courses from top providers. Earn certifications and build expertise.
        </p>
      </div>

      {/* Featured Course */}
      {featuredCourse && (
        <Card className="cyber-border bg-gradient-card">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-primary text-primary-foreground">Featured Course</Badge>
              <Badge className={`${getLevelColor(featuredCourse.level)} text-white`}>
                {featuredCourse.level}
              </Badge>
              <Badge className={getPriceColor(featuredCourse.price)}>
                {featuredCourse.price}
              </Badge>
            </div>
            <CardTitle className="text-2xl">{featuredCourse.title}</CardTitle>
            <CardDescription className="text-base">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-4 w-4" />
                <span className="font-medium">{featuredCourse.provider}</span>
              </div>
              {featuredCourse.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {featuredCourse.duration}
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {featuredCourse.enrolled.toLocaleString()} enrolled
              </div>
              <div className="flex items-center gap-1">
                {renderStars(featuredCourse.rating)}
                <span className="ml-1">{featuredCourse.rating}</span>
              </div>
              {featuredCourse.certification && (
                <div className="flex items-center gap-1">
                  <Award className="h-4 w-4 text-primary" />
                  Certificate
                </div>
              )}
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-sm">Course Topics:</h4>
              <div className="flex flex-wrap gap-2">
                {featuredCourse.topics.map((topic, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>

            <Badge variant="outline" className="w-full md:w-auto justify-center">
              Course Available
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regularCourses.map((course) => (
          <Card key={course.id} className="cyber-border hover:shadow-glow transition-all duration-300 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge className={`${getLevelColor(course.level)} text-white text-xs`}>
                  {course.level}
                </Badge>
                <Badge className={`${getPriceColor(course.price)} text-xs`}>
                  {course.price}
                </Badge>
              </div>
              <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
              <CardDescription className="text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-3 w-3" />
                  <span className="font-medium">{course.provider}</span>
                </div>
                <p className="line-clamp-2">{course.description}</p>
              </CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {course.enrolled.toLocaleString()}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {renderStars(course.rating)}
                  <span className="text-xs ml-1">{course.rating}</span>
                </div>
                {course.certification && (
                  <div className="flex items-center gap-1">
                    <Award className="h-3 w-3 text-primary" />
                    <span className="text-xs">Certificate</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 flex-1">
                <h4 className="font-medium text-xs">Topics:</h4>
                <div className="flex flex-wrap gap-1">
                  {course.topics.slice(0, 3).map((topic, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {topic}
                    </Badge>
                  ))}
                  {course.topics.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{course.topics.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <Badge variant="outline" className="w-full mt-auto justify-center">
                Course Available
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Learning Paths */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            Recommended Learning Paths
          </CardTitle>
          <CardDescription>
            Structured pathways to build expertise in specific cybersecurity domains
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-semibold mb-2">Security Analyst Track</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Introduction to Cybersecurity</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Network Security Essentials</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Incident Response & Forensics</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-semibold mb-2">Penetration Tester Track</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Introduction to Cybersecurity</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Ethical Hacking & Pen Testing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Cryptography & Data Protection</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-semibold mb-2">Cloud Security Track</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Network Security Essentials</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Cloud Security Fundamentals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>Cryptography & Data Protection</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Courses;