import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Plus, Edit, Trash2, Eye, Filter, MoreVertical, Copy, Archive, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const initialArticles = [
  { id: 1, title: "The Future of Web Development", status: "Published", views: "12.5K", date: "Mar 15, 2024", category: "Technology", featured: true },
  { id: 2, title: "Mastering Modern Design Systems", status: "Published", views: "9.8K", date: "Mar 12, 2024", category: "Design", featured: false },
  { id: 3, title: "The Art of Minimalist UI", status: "Draft", views: "-", date: "Mar 10, 2024", category: "Design", featured: false },
  { id: 4, title: "Building Scalable Applications", status: "Published", views: "8.2K", date: "Mar 8, 2024", category: "Development", featured: true },
  { id: 5, title: "User Experience Principles", status: "Published", views: "7.1K", date: "Mar 5, 2024", category: "UX", featured: false },
  { id: 6, title: "Performance Optimization Tips", status: "Archived", views: "5.2K", date: "Mar 3, 2024", category: "Performance", featured: false }
];

export default function ContentManagement() {
  const [articles, setArticles] = useState(initialArticles);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteDialog, setDeleteDialog] = useState<number | null>(null);

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || article.status.toLowerCase() === statusFilter;
    const matchesCategory = categoryFilter === "all" || article.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleDelete = (id: number) => {
    setArticles(articles.filter(a => a.id !== id));
    setDeleteDialog(null);
  };

  const handleToggleFeatured = (id: number) => {
    setArticles(articles.map(a => 
      a.id === id ? { ...a, featured: !a.featured } : a
    ));
  };

  const handleDuplicate = (id: number) => {
    const article = articles.find(a => a.id === id);
    if (article) {
      const newArticle = {
        ...article,
        id: Math.max(...articles.map(a => a.id)) + 1,
        title: `${article.title} (Copy)`,
        status: "Draft"
      };
      setArticles([...articles, newArticle]);
    }
  };

  const handleArchive = (id: number) => {
    setArticles(articles.map(a => 
      a.id === id ? { ...a, status: "Archived" } : a
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
          <p className="text-gray-600 mt-2">Manage all your articles and content</p>
        </div>
        <Link to="/admin/editor">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Article
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{articles.filter(a => a.status === "Published").length}</div>
            <p className="text-sm text-gray-600">Published</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{articles.filter(a => a.status === "Draft").length}</div>
            <p className="text-sm text-gray-600">Drafts</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{articles.filter(a => a.featured).length}</div>
            <p className="text-sm text-gray-600">Featured</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold">{articles.filter(a => a.status === "Archived").length}</div>
            <p className="text-sm text-gray-600">Archived</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search articles..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
                <SelectItem value="Development">Development</SelectItem>
                <SelectItem value="UX">UX</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredArticles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {article.featured && <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />}
                      <span className="font-medium">{article.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{article.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      article.status === "Published" ? "default" : 
                      article.status === "Draft" ? "secondary" : 
                      "outline"
                    }>
                      {article.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{article.views}</TableCell>
                  <TableCell>{article.date}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" title="View">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Edit">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Toggle Featured"
                        onClick={() => handleToggleFeatured(article.id)}
                      >
                        <Star className={`h-4 w-4 ${article.featured ? 'fill-yellow-500 text-yellow-500' : ''}`} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Duplicate"
                        onClick={() => handleDuplicate(article.id)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Archive"
                        onClick={() => handleArchive(article.id)}
                      >
                        <Archive className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Delete"
                        onClick={() => setDeleteDialog(article.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No articles found matching your filters
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog !== null} onOpenChange={() => setDeleteDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Article</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this article? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteDialog && handleDelete(deleteDialog)}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
