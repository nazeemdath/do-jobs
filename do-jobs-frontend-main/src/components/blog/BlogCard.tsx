import { Link } from "react-router-dom";
import { BlogPost } from "@/types/blog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowRight, Eye, Clock, Calendar } from "lucide-react";
import { format } from "date-fns";

interface BlogCardProps {
  post: BlogPost;
  compact?: boolean;
  featured?: boolean;
}

export const BlogCard = ({ post, compact = false, featured = false }: BlogCardProps) => {
  const formattedDate = format(new Date(post.publishedDate), "MMM dd, yyyy");
  
  if (featured) {
    return (
      <Link to={`/blog/${post.slug}`}>
        <Card className="overflow-hidden hover:shadow-lg transition-all border-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950 dark:via-purple-950 dark:to-pink-950">
          <CardContent className="p-8">
            <Badge className="mb-4 bg-indigo-500 text-white">{post.category}</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">{post.title}</h2>
            <p className="text-lg text-muted-foreground mb-6 line-clamp-2">{post.excerpt}</p>
            
            <div className="flex items-center gap-4 mb-6">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-indigo-500 text-white">
                  {post.author.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-foreground">{post.author.name}</p>
                <p className="text-sm text-muted-foreground">{post.author.role}</p>
              </div>
              <div className="ml-auto text-right text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formattedDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime} min
                  </span>
                  {post.views && (
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {post.views}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Continue Reading <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </Link>
    );
  }

  if (compact) {
    return (
      <Link to={`/blog/${post.slug}`}>
        <Card className="hover:shadow-md transition-all h-full">
          <CardContent className="p-4">
            <Badge variant="secondary" className="mb-2">{post.category}</Badge>
            <h3 className="font-bold text-base mb-2 line-clamp-2">{post.title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{formattedDate}</span>
              <span>•</span>
              <span>{post.readTime} min</span>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link to={`/blog/${post.slug}`}>
      <Card className="hover:shadow-lg transition-all hover:scale-[1.02] h-full">
        <CardContent className="p-6">
          <div className="aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 rounded-lg flex items-center justify-center mb-4">
            <Badge className="bg-indigo-500 text-white">{post.category}</Badge>
          </div>
          
          <div className="flex items-center gap-2 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-indigo-500 text-white text-xs">
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-sm text-foreground">{post.author.name}</p>
              <p className="text-xs text-muted-foreground">{post.author.role}</p>
            </div>
          </div>
          
          <h3 className="font-bold text-xl mb-2 text-foreground line-clamp-2">{post.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
          
          <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {post.readTime} min
            </span>
            {post.views && (
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {post.views}
              </span>
            )}
          </div>
          
          <Button variant="ghost" className="w-full justify-between group">
            Read More 
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
};
