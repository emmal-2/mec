import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const categories = [
  { name: "Technology", count: 24, color: "bg-blue-500", description: "Latest tech trends and innovations" },
  { name: "Design", count: 18, color: "bg-purple-500", description: "UI/UX and visual design" },
  { name: "Development", count: 32, color: "bg-green-500", description: "Coding and software engineering" },
  { name: "UX", count: 15, color: "bg-pink-500", description: "User experience best practices" },
  { name: "Performance", count: 12, color: "bg-orange-500", description: "Optimization techniques" },
  { name: "Business", count: 20, color: "bg-indigo-500", description: "Strategy and growth" }
];

export default function Categories() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Categories</h1>
          <p className="text-lg text-gray-600">Explore articles by topic</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.name} to="/articles">
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                <CardHeader>
                  <div className={`w-12 h-12 ${category.color} rounded-lg mb-4 group-hover:scale-110 transition-transform`} />
                  <CardTitle className="text-2xl">{category.name}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{category.count} articles</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
