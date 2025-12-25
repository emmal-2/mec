import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";

const articleData: Record<string, any> = {
  "1": {
    title: "The Future of Web Development",
    content: `
      <p>Web development is evolving at an unprecedented pace. As we look toward the future, several key trends are shaping how we build and interact with web applications.</p>
      
      <h2>The Rise of AI-Powered Development</h2>
      <p>Artificial intelligence is transforming how developers write code, debug applications, and optimize performance. Tools powered by machine learning are becoming indispensable in modern development workflows.</p>
      
      <h2>WebAssembly and Performance</h2>
      <p>WebAssembly is enabling near-native performance in web browsers, opening up new possibilities for complex applications that were previously only possible as native software.</p>
      
      <h2>The Jamstack Revolution</h2>
      <p>Static site generators and headless CMS solutions are redefining how we think about web architecture, offering better performance, security, and developer experience.</p>
      
      <h2>Conclusion</h2>
      <p>The future of web development is bright, with new technologies and methodologies emerging to solve complex problems and create better user experiences.</p>
    `,
    author: "Sarah Johnson",
    date: "March 15, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
    category: "Technology"
  }
};

export default function ArticleDetail() {
  const { id } = useParams();
  const article = articleData[id || "1"] || articleData["1"];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/articles">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
          </Button>
        </Link>

        <article>
          <div className="mb-8">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
              {article.category}
            </span>
            <h1 className="text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>

          <div className="aspect-video overflow-hidden rounded-lg mb-12">
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>
      </div>
    </div>
  );
}
