import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

// Mock data for featured articles
const featuredArticles = [
  {
    id: 1,
    title: "The Future of Web Development",
    excerpt: "Exploring the latest trends and technologies shaping the future of web development in 2024 and beyond.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    category: "Technology"
  },
  {
    id: 2,
    title: "Mastering Modern Design Systems",
    excerpt: "A comprehensive guide to building scalable and maintainable design systems for modern applications.",
    author: "Michael Chen",
    date: "March 12, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    category: "Design"
  },
  {
    id: 3,
    title: "The Art of Minimalist UI",
    excerpt: "Discover how less can be more when it comes to creating beautiful and functional user interfaces.",
    author: "Emma Williams",
    date: "March 10, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
    category: "Design"
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    excerpt: "Best practices and patterns for creating applications that can grow with your business needs.",
    author: "David Martinez",
    date: "March 8, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    category: "Development"
  },
  {
    id: 5,
    title: "User Experience Principles",
    excerpt: "Essential UX principles every designer and developer should know to create delightful experiences.",
    author: "Lisa Anderson",
    date: "March 5, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
    category: "UX"
  },
  {
    id: 6,
    title: "Performance Optimization Tips",
    excerpt: "Practical techniques to make your web applications faster and more efficient for users.",
    author: "James Wilson",
    date: "March 3, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    category: "Performance"
  }
];

function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,0,0,0.02)_0%,transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block mb-8 px-4 py-1.5 bg-black/5 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 border border-black/5">
            Welcome to ModernBlog
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
            Discover Stories That<br />Inspire & Inform
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Explore our collection of thoughtfully crafted articles on design, development, and digital innovation.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/articles">
              <Button size="lg" className="px-8 py-6 text-base bg-gray-900 hover:bg-gray-800 text-white shadow-sm hover:shadow-md transition-all duration-200">
                Start Reading
              </Button>
            </Link>
            <Link to="/categories">
              <Button size="lg" variant="outline" className="px-8 py-6 text-base border-gray-300 text-gray-700 hover:bg-gray-50 shadow-sm transition-all duration-200">
                Browse Topics
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="relative bg-white/60 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-200/50 p-2 hover:shadow-md transition-all duration-300">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                type="text" 
                placeholder="Search articles..." 
                className="pl-14 h-12 text-base border-0 bg-transparent focus:ring-1 focus:ring-gray-300 rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-gray-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold text-gray-900">Featured Articles</h3>
              <p className="text-gray-600 mt-2">Handpicked stories for you</p>
            </div>
            <Link to="/articles">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900 hover:bg-gray-100">
                View All →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <Link key={article.id} to={`/article/${article.id}`}>
                <Card 
                  className="group cursor-pointer overflow-hidden border border-gray-200/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm h-full"
                >
                  <div className="aspect-video overflow-hidden relative bg-gray-100">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 z-20">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-medium rounded-full shadow-sm border border-gray-200/50">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <CardHeader className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{article.readTime}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-gray-600 transition-colors duration-300 line-clamp-2">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 line-clamp-2">
                      {article.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm text-gray-700">{article.author}</span>
                      <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        →
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05)_0%,transparent_50%)]"></div>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium border border-white/10">
            Stay Connected
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Never Miss a Story
          </h3>
          <p className="text-lg text-white/70 mb-10">
            Get the latest articles delivered straight to your inbox every week.
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="h-12 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-white/30"
            />
            <Button size="lg" className="px-8 h-12 bg-white text-gray-900 hover:bg-gray-100 font-medium">
              Subscribe
            </Button>
          </div>
          <p className="text-white/50 text-sm mt-4">Join 50,000+ readers. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;