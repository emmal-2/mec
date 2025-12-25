import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Eye, Upload, Bold, Italic, List, Link as LinkIcon, Image as ImageIcon, Code, AlignLeft, AlignCenter, AlignRight, Undo, Redo } from "lucide-react";
import { useState } from "react";

export default function Editor() {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [readTime, setReadTime] = useState("");
  const [tags, setTags] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const handleSaveDraft = () => {
    alert("Draft saved successfully!");
  };

  const handlePublish = () => {
    if (!title || !content || !category) {
      alert("Please fill in all required fields");
      return;
    }
    alert("Article published successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Article Editor</h1>
          <p className="text-gray-600 mt-2">Create or edit your article</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowPreview(!showPreview)}>
            <Eye className="mr-2 h-4 w-4" />
            {showPreview ? "Edit" : "Preview"}
          </Button>
          <Button variant="outline" onClick={handleSaveDraft}>
            Save Draft
          </Button>
          <Button onClick={handlePublish}>
            <Save className="mr-2 h-4 w-4" />
            Publish
          </Button>
        </div>
      </div>

      {!showPreview ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Article Title *
                  </label>
                  <Input 
                    placeholder="Enter article title..." 
                    className="text-lg"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excerpt *
                  </label>
                  <Textarea 
                    placeholder="Brief description of your article..." 
                    rows={3}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content *
                  </label>
                  
                  {/* Toolbar */}
                  <div className="border border-gray-300 rounded-t-lg p-2 bg-gray-50 flex flex-wrap gap-1">
                    <Button variant="ghost" size="sm" title="Bold">
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Italic">
                      <Italic className="h-4 w-4" />
                    </Button>
                    <div className="w-px h-6 bg-gray-300 mx-1" />
                    <Button variant="ghost" size="sm" title="Align Left">
                      <AlignLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Align Center">
                      <AlignCenter className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Align Right">
                      <AlignRight className="h-4 w-4" />
                    </Button>
                    <div className="w-px h-6 bg-gray-300 mx-1" />
                    <Button variant="ghost" size="sm" title="List">
                      <List className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Link">
                      <LinkIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Image">
                      <ImageIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Code">
                      <Code className="h-4 w-4" />
                    </Button>
                    <div className="w-px h-6 bg-gray-300 mx-1" />
                    <Button variant="ghost" size="sm" title="Undo">
                      <Undo className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Redo">
                      <Redo className="h-4 w-4" />
                    </Button>
                  </div>

                  <Textarea 
                    placeholder="Write your article content here..." 
                    rows={20}
                    className="rounded-t-none border-t-0"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="font-semibold text-lg">SEO Settings</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta Title
                  </label>
                  <Input placeholder="SEO optimized title" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta Description
                  </label>
                  <Textarea 
                    placeholder="SEO description (150-160 characters)" 
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Focus Keyword
                  </label>
                  <Input placeholder="Primary keyword" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6 space-y-4">
                <h3 className="font-semibold text-lg">Article Settings</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="ux">UX</SelectItem>
                      <SelectItem value="performance">Performance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Author
                  </label>
                  <Input 
                    placeholder="Author name"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Read Time
                  </label>
                  <Input 
                    placeholder="e.g., 5 min read"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <Input 
                    placeholder="Separate with commas"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Publish Date
                  </label>
                  <Input type="date" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Featured Image
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload image</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-3">
                <h3 className="font-semibold">Publishing Options</h3>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="featured" className="rounded" />
                  <label htmlFor="featured" className="text-sm">Mark as featured</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="comments" className="rounded" defaultChecked />
                  <label htmlFor="comments" className="text-sm">Allow comments</label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="newsletter" className="rounded" />
                  <label htmlFor="newsletter" className="text-sm">Send to newsletter</label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                  {category || "Category"}
                </span>
                <h1 className="text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
                  {title || "Article Title"}
                </h1>
                <div className="flex items-center gap-6 text-gray-600">
                  <span>{author || "Author Name"}</span>
                  <span>•</span>
                  <span>{readTime || "5 min read"}</span>
                  <span>•</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-600 mb-8">{excerpt || "Article excerpt will appear here..."}</p>
                <div className="whitespace-pre-wrap">{content || "Article content will appear here..."}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
