import Link from 'next/link';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/resumatic/footer';
import { blogPosts } from '@/lib/blog-posts';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Resume Writing Guides & Tips',
  description:
    'Practical, no-fluff guides on writing ATS-friendly resumes, avoiding common mistakes, and choosing the right template for your industry.',
};

export default function BlogIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
            Resume Writing Guides
          </h1>
          <p className="mt-4 text-muted-foreground">
            Practical advice on formatting, wording, and structuring your resume — written to help you get
            more interviews, not just fill space.
          </p>
        </div>
        <div className="grid gap-6 max-w-3xl mx-auto">
          {blogPosts
            .slice()
            .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
            .map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                <Card className="transition-shadow duration-300 hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </time>
                      <span>&middot;</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    <CardDescription>{post.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Read guide <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
