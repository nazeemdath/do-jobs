import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BlogCard } from "@/components/blog/BlogCard";
import { sampleBlogs } from "@/data/sampleBlogs";
import { ArrowLeft, Heart, Share2, Bookmark, Calendar, Clock, Eye } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = sampleBlogs.find(p => p.slug === slug);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(post?.likes || 0);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Article not found</h1>
          <Button onClick={() => navigate("/blogs")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blogs
          </Button>
        </div>
      </div>
    );
  }

  const formattedDate = format(new Date(post.publishedDate), "MMMM dd, yyyy");
  const relatedPosts = sampleBlogs
    .filter(p => p.id !== post.id && p.category === post.category)
    .slice(0, 3);

  const handleLike = () => {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
      toast.success("Added to liked articles");
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  };

  const handleSave = () => {
    setSaved(!saved);
    toast.success(saved ? "Removed from saved articles" : "Article saved");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    }
  };

  return (
    <>
      <Helmet>
        <title>{post.title} | DO Jobs Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header with back button */}
        <div className="border-b bg-card sticky top-0 z-10">
          <div className="container max-w-4xl mx-auto px-4 py-4">
            <Link to="/blogs">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Articles
              </Button>
            </Link>
          </div>
        </div>

        <article className="container max-w-4xl mx-auto px-4 py-8">
          {/* Category Badge */}
          <Badge className="mb-4 bg-indigo-500 text-white">{post.category}</Badge>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground leading-tight">
            {post.title}
          </h1>

          {/* Author Card */}
          <div className="flex items-center gap-4 p-4 bg-muted rounded-lg mb-6">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-indigo-500 text-white text-lg">
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-lg text-foreground">{post.author.name}</p>
              <p className="text-sm text-muted-foreground">{post.author.role}</p>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div className="flex items-center gap-1 mb-1">
                <Calendar className="h-3 w-3" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{post.readTime} min read</span>
              </div>
            </div>
          </div>

          {/* Featured Image Placeholder */}
          <div className="aspect-video rounded-xl overflow-hidden mb-8 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 flex items-center justify-center">
            <div className="text-center p-8">
              <p className="text-6xl mb-2">📝</p>
              <p className="text-muted-foreground">Featured Image</p>
            </div>
          </div>

          {/* Engagement Actions */}
          <div className="flex flex-wrap items-center gap-4 p-4 border rounded-lg mb-8">
            <Button 
              variant={liked ? "default" : "outline"} 
              size="sm"
              onClick={handleLike}
            >
              <Heart className={`h-4 w-4 mr-2 ${liked ? "fill-current" : ""}`} />
              {likes} Likes
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare}>
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button 
              variant={saved ? "default" : "outline"} 
              size="sm"
              onClick={handleSave}
            >
              <Bookmark className={`h-4 w-4 mr-2 ${saved ? "fill-current" : ""}`} />
              {saved ? "Saved" : "Save"}
            </Button>
            {post.views && (
              <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                {post.views} views
              </div>
            )}
          </div>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none dark:prose-invert mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              lineHeight: '1.8'
            }}
          />

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-12 pb-12 border-b">
            <p className="font-medium mr-2 text-foreground">Tags:</p>
            {post.tags.map(tag => (
              <Badge key={tag} variant="secondary" className="capitalize">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Author Bio */}
          <section className="p-6 bg-muted rounded-xl mb-12">
            <h3 className="font-bold text-lg mb-4 text-foreground">About the Author</h3>
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-indigo-500 text-white text-xl">
                  {post.author.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-lg text-foreground">{post.author.name}</p>
                <p className="text-sm text-muted-foreground mb-2">{post.author.role}</p>
                <p className="text-sm text-foreground">
                  Passionate about helping professionals achieve their career goals through 
                  practical advice and proven strategies. With years of experience in career 
                  development, {post.author.name} provides insights that make a real difference.
                </p>
              </div>
            </div>
          </section>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6 text-foreground">Related Articles</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {relatedPosts.map(relatedPost => (
                  <BlogCard key={relatedPost.id} post={relatedPost} compact />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </>
  );
};

export default BlogDetail;
