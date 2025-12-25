import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About ModernBlog</h1>
          <p className="text-xl text-gray-600">
            A platform dedicated to sharing knowledge and inspiring creativity
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-12">
          <p>
            ModernBlog was created with a simple mission: to provide a beautiful, distraction-free 
            platform for writers and readers to connect through thoughtful content.
          </p>
          
          <h2>Our Story</h2>
          <p>
            Founded in 2024, we've grown from a small blog to a thriving community of writers, 
            designers, and developers sharing their expertise and experiences.
          </p>

          <h2>What We Believe</h2>
          <p>
            We believe in the power of well-crafted content to educate, inspire, and transform. 
            Our platform is designed to put the focus where it belongs: on the stories and ideas 
            that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-blue-600">500+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Published Articles</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-blue-600">50K+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Monthly Readers</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-blue-600">100+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Contributors</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
