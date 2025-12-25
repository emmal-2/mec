import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200/50 bg-white/80 backdrop-blur-xl sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/">
                <h1 className="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
                  ModernBlog
                </h1>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link to="/articles" className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm relative group">
                Articles
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link to="/categories" className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm relative group">
                Categories
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link to="/about" className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link to="/contact" className="text-gray-600 hover:text-gray-900 transition-colors font-medium text-sm relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-gray-100 transition-colors">
                <Search className="h-5 w-5" />
              </Button>
              <Link to="/contact">
                <Button className="bg-gray-900 hover:bg-gray-800 text-white shadow-sm transition-all duration-200">
                  Contact
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <Outlet />

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0%,transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="text-xl font-bold text-white mb-4">ModernBlog</h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                A platform for sharing knowledge and inspiring creativity through beautiful stories.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Categories</h5>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><Link to="/categories" className="hover:text-white transition-colors">Technology</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">Design</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">Development</Link></li>
                <li><Link to="/categories" className="hover:text-white transition-colors">UX</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Company</h5>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Connect</h5>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">RSS</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
            <p>© 2024 ModernBlog. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}