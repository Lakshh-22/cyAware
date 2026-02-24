import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Newspaper, ExternalLink, Clock, TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  fullContent: string;
  category: 'Breach' | 'Threat' | 'Security' | 'Policy' | 'Technology';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  publishedAt: string;
  source: string;
  readTime: number;
  url: string;
  featured?: boolean;
}

const cybersecurityNews: NewsArticle[] = [
  {
    id: '1',
    title: 'Major Banking Trojan Targets Mobile Users Worldwide',
    summary: 'A sophisticated banking malware campaign has been discovered targeting Android and iOS users across 40 countries, stealing credentials through fake banking apps.',
    fullContent: 'Security researchers from multiple cybersecurity firms have uncovered a sophisticated banking malware campaign that has been targeting mobile users across 40 countries. The malware, dubbed "MobileBanker", operates by distributing fake banking applications through third-party app stores and phishing campaigns. Once installed, the malware can intercept SMS messages, capture screenshots, and overlay fake login screens on legitimate banking apps. The campaign has already affected over 100,000 users worldwide, with the highest concentration of victims in Europe and North America. Financial institutions are working closely with security vendors to develop countermeasures, while users are advised to only download banking apps from official app stores and enable two-factor authentication.',
    category: 'Threat',
    severity: 'Critical',
    publishedAt: '2024-01-15',
    source: 'CyberSecurity Daily',
    readTime: 5,
    url: '#',
    featured: true
  },
  {
    id: '2',
    title: 'New Zero-Day Vulnerability Found in Popular Email Clients',
    summary: 'Security researchers have identified a critical zero-day exploit affecting millions of email users. Patches are being developed by major vendors.',
    fullContent: 'A critical zero-day vulnerability has been discovered in several popular email clients, including Microsoft Outlook, Mozilla Thunderbird, and Apple Mail. The vulnerability, tracked as CVE-2024-0001, allows attackers to execute arbitrary code by sending specially crafted emails with malicious attachments. The flaw lies in the way these applications process certain file formats, particularly compressed archives. Successful exploitation could lead to complete system compromise, data theft, and lateral movement within corporate networks. Security researchers who discovered the vulnerability have worked responsibly with vendors to develop patches. Microsoft has already released an emergency update, while other vendors are expected to follow suit within the next 48 hours.',
    category: 'Security',
    severity: 'High',
    publishedAt: '2024-01-14',
    source: 'InfoSec Weekly',
    readTime: 3,
    url: '#'
  },
  {
    id: '3',
    title: 'EU Implements Stricter Cybersecurity Regulations for IoT Devices',
    summary: 'The European Union has announced new mandatory cybersecurity standards for Internet of Things devices sold within member countries.',
    fullContent: 'The European Union has officially implemented the Cyber Resilience Act, introducing mandatory cybersecurity requirements for Internet of Things (IoT) devices sold within EU member countries. The new regulations require manufacturers to implement security-by-design principles, provide regular security updates for at least five years, and maintain vulnerability disclosure processes. Devices must undergo conformity assessments before being placed on the market, and manufacturers face significant fines for non-compliance. The regulations cover a wide range of products, including smart home devices, wearables, connected cars, and industrial IoT equipment. Industry experts estimate that the new requirements will increase manufacturing costs by 10-15% but significantly improve the overall security posture of connected devices.',
    category: 'Policy',
    severity: 'Medium',
    publishedAt: '2024-01-13',
    source: 'Tech Policy Today',
    readTime: 4,
    url: '#'
  },
  {
    id: '4',
    title: 'AI-Powered Phishing Attacks Increase by 300% This Quarter',
    summary: 'Cybercriminals are leveraging artificial intelligence to create more convincing phishing emails, leading to a significant increase in successful attacks.',
    fullContent: 'Cybersecurity firms are reporting a dramatic 300% increase in AI-powered phishing attacks during the last quarter. Criminals are using large language models to generate highly convincing phishing emails that can bypass traditional spam filters and fool even security-aware users. These AI-generated emails feature perfect grammar, personalized content, and sophisticated social engineering techniques. The attacks often impersonate trusted brands, colleagues, or government agencies with unprecedented accuracy. Security researchers have observed campaigns targeting financial institutions, healthcare organizations, and government agencies. The rise of AI-powered attacks has prompted cybersecurity vendors to develop AI-based defense mechanisms, leading to an "arms race" between attackers and defenders in the cybersecurity landscape.',
    category: 'Threat',
    severity: 'High',
    publishedAt: '2024-01-12',
    source: 'AI Security Report',
    readTime: 6,
    url: '#'
  },
  {
    id: '5',
    title: 'Breakthrough in Quantum-Resistant Encryption Technologies',
    summary: 'Researchers announce major progress in developing encryption methods that can withstand attacks from quantum computers.',
    fullContent: 'A team of international cryptographers has announced a significant breakthrough in quantum-resistant encryption technologies. The new algorithm, called "QuantumShield", provides enhanced security against both classical and quantum computer attacks while maintaining performance comparable to current encryption standards. The development comes as governments and organizations worldwide prepare for the eventual arrival of cryptographically relevant quantum computers, which could potentially break current encryption methods. The research team has successfully demonstrated the algorithm\'s resistance to known quantum attacks and submitted it for evaluation by international standards organizations. Major technology companies, including Google, IBM, and Microsoft, have expressed interest in implementing the new encryption standard in their products. The breakthrough represents a crucial step toward securing digital communications in the post-quantum era.',
    category: 'Technology',
    severity: 'Low',
    publishedAt: '2024-01-11',
    source: 'Quantum Computing News',
    readTime: 7,
    url: '#'
  }
];

const CyberNews = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Breach': return 'bg-red-500';
      case 'Threat': return 'bg-orange-500';
      case 'Security': return 'bg-blue-500';
      case 'Policy': return 'bg-green-500';
      case 'Technology': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'border-red-500 text-red-600';
      case 'High': return 'border-orange-500 text-orange-600';
      case 'Medium': return 'border-yellow-500 text-yellow-600';
      case 'Low': return 'border-green-500 text-green-600';
      default: return 'border-gray-500 text-gray-600';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'Critical':
      case 'High':
        return AlertTriangle;
      case 'Medium':
        return Shield;
      case 'Low':
        return TrendingUp;
      default:
        return Shield;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const featuredArticle = cybersecurityNews.find(article => article.featured);
  const regularArticles = cybersecurityNews.filter(article => !article.featured);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent">
          Cybersecurity News Hub 📰
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Stay updated with the latest cybersecurity threats, breaches, and security developments.
        </p>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <Card className="cyber-border bg-gradient-card">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-primary text-primary-foreground">Featured</Badge>
              <Badge className={`${getCategoryColor(featuredArticle.category)} text-white`}>
                {featuredArticle.category}
              </Badge>
            </div>
            <CardTitle className="text-2xl">{featuredArticle.title}</CardTitle>
            <CardDescription className="text-base">
              {featuredArticle.summary}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {featuredArticle.readTime} min read
                </div>
                <div>{featuredArticle.source}</div>
                <div>{formatDate(featuredArticle.publishedAt)}</div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className={getSeverityColor(featuredArticle.severity)}>
                  {(() => {
                    const SeverityIcon = getSeverityIcon(featuredArticle.severity);
                    return <SeverityIcon className="h-3 w-3 mr-1" />;
                  })()}
                  {featuredArticle.severity}
                </Badge>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" onClick={() => setSelectedArticle(featuredArticle)}>
                      Read More
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-xl">{featuredArticle.title}</DialogTitle>
                      <DialogDescription className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredArticle.readTime} min read
                        </span>
                        <span>{featuredArticle.source}</span>
                        <span>{formatDate(featuredArticle.publishedAt)}</span>
                      </DialogDescription>
                    </DialogHeader>
                    <div className="mt-4 prose prose-sm max-w-none dark:prose-invert">
                      <p className="text-base leading-relaxed">{featuredArticle.fullContent}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* News Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {regularArticles.map((article) => {
          const SeverityIcon = getSeverityIcon(article.severity);
          
          return (
            <Card key={article.id} className="cyber-border hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge className={`${getCategoryColor(article.category)} text-white`}>
                    {article.category}
                  </Badge>
                  <Badge variant="outline" className={getSeverityColor(article.severity)}>
                    <SeverityIcon className="h-3 w-3 mr-1" />
                    {article.severity}
                  </Badge>
                </div>
                <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {article.summary}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime} min
                    </div>
                    <div>{article.source}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      {formatDate(article.publishedAt)}
                    </span>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="ghost" onClick={() => setSelectedArticle(article)}>
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-xl">{article.title}</DialogTitle>
                          <DialogDescription className="flex items-center gap-4 text-sm">
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {article.readTime} min read
                            </span>
                            <span>{article.source}</span>
                            <span>{formatDate(article.publishedAt)}</span>
                          </DialogDescription>
                        </DialogHeader>
                        <div className="mt-4 prose prose-sm max-w-none dark:prose-invert">
                          <p className="text-base leading-relaxed">{article.fullContent}</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* News Categories */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-primary" />
            News Categories
          </CardTitle>
          <CardDescription>
            Browse news by category to find topics that interest you most
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Breach', 'Threat', 'Security', 'Policy', 'Technology'].map((category) => (
              <Button
                key={category}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-primary/10"
              >
                <div className={`w-3 h-3 rounded-full ${getCategoryColor(category)}`}></div>
                <span className="text-sm">{category}</span>
                <span className="text-xs text-muted-foreground">
                  {cybersecurityNews.filter(article => article.category === category).length} articles
                </span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Alert Summary */}
      <Card className="cyber-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            Today's Security Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
              <div className="text-2xl font-bold text-red-600">
                {cybersecurityNews.filter(a => a.severity === 'Critical').length}
              </div>
              <div className="text-sm text-muted-foreground">Critical Alerts</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <div className="text-2xl font-bold text-orange-600">
                {cybersecurityNews.filter(a => a.severity === 'High').length}
              </div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20">
              <div className="text-2xl font-bold text-yellow-600">
                {cybersecurityNews.filter(a => a.severity === 'Medium').length}
              </div>
              <div className="text-sm text-muted-foreground">Medium Priority</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
              <div className="text-2xl font-bold text-green-600">
                {cybersecurityNews.filter(a => a.category === 'Technology').length}
              </div>
              <div className="text-sm text-muted-foreground">Tech Updates</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CyberNews;