import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { BlogCard } from "@/components/blog/BlogCard";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { sampleBlogs } from "@/data/sampleBlogs";
import { FileText } from "lucide-react";

const STORAGE_KEY = "blogs-filters";

const Blogs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Load filters from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { category, sort } = JSON.parse(saved);
      if (category) setSelectedCategory(category);
      if (sort) setSortBy(sort);
    }
  }, []);

  // Save filters to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      category: selectedCategory,
      sort: sortBy
    }));
  }, [selectedCategory, sortBy]);

  const getFilteredBlogs = () => {
    let blogs = [...sampleBlogs];
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      blogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.author.name.toLowerCase().includes(query) ||
        blog.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Category filter
    if (selectedCategory !== "all") {
      blogs = blogs.filter(blog => blog.category === selectedCategory);
    }
    
    // Sort
    switch (sortBy) {
      case "newest":
        return blogs.sort((a, b) => 
          new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
        );
      case "popular":
        return blogs.sort((a, b) => (b.likes || 0) - (a.likes || 0));
      case "most-viewed":
        return blogs.sort((a, b) => (b.views || 0) - (a.views || 0));
      default:
        return blogs;
    }
  };

  const filteredBlogs = getFilteredBlogs();
  const featuredPost = filteredBlogs[0];
  const regularPosts = filteredBlogs.slice(1);

  return (
    <>
      <Helmet>
        <title>Career Growth Hub - Expert Advice & Tips | DO Jobs</title>
        <meta 
          name="description" 
          content="Explore expert career advice, job hunting tips, interview preparation guides, and professional development insights. Accelerate your career with DO Jobs blog." 
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-background dark:via-background dark:to-background">
        {/* Header */}
        <header className="bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white py-16">
          <div className="container max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">Career Growth Hub</h1>
            </div>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl">
              Expert advice, tips, and insights to accelerate your career
            </p>
          </div>
        </header>

        <div className="container max-w-6xl mx-auto px-4 py-8">
          {/* Filters */}
          <div className="mb-8">
            <BlogFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortBy={sortBy}
              onSortChange={setSortBy}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>

          {/* Featured Post */}
          {featuredPost && !searchQuery && selectedCategory === "all" && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Featured Article</h2>
              <BlogCard post={featuredPost} featured />
            </div>
          )}

          {/* Blog Grid */}
          {regularPosts.length > 0 ? (
            <>
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                {searchQuery ? "Search Results" : "Latest Articles"}
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {regularPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg font-medium text-foreground">No articles found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Blogs;
