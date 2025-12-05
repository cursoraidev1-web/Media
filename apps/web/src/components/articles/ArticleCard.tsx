import Link from 'next/link';
import { Badge } from '@repo/ui';

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  featuredImageUrl?: string;
  publishedAt: string;
  readingTimeMinutes: number;
  category?: { name: string; slug: string };
  author?: { name: string };
}

export function ArticleCard({
  article,
  variant = 'default',
}: {
  article: Article;
  variant?: 'default' | 'grid';
}) {
  if (variant === 'grid') {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
        {article.featuredImageUrl && (
          <div className="aspect-video w-full bg-gray-200"></div>
        )}
        <div className="p-4">
          <Badge variant="primary" className="mb-2">
            {article.category?.name}
          </Badge>
          <h3 className="text-lg font-bold mb-2">
            <Link href={`/news/${article.slug}`} className="hover:text-primary-600">
              {article.title}
            </Link>
          </h3>
          <p className="text-sm text-gray-500">
            {new Date(article.publishedAt).toLocaleDateString()} • {article.readingTimeMinutes} min
            read
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow">
      <div className="flex gap-4 p-4">
        {article.featuredImageUrl && (
          <div className="w-48 h-32 bg-gray-200 rounded flex-shrink-0"></div>
        )}
        <div className="flex-1">
          <Badge variant="primary" className="mb-2">
            {article.category?.name}
          </Badge>
          <h3 className="text-xl font-bold mb-2">
            <Link href={`/news/${article.slug}`} className="hover:text-primary-600">
              {article.title}
            </Link>
          </h3>
          {article.excerpt && <p className="text-gray-600 mb-3 line-clamp-2">{article.excerpt}</p>}
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>By {article.author?.name}</span>
            <span>•</span>
            <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            <span>•</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>
        </div>
      </div>
    </div>
  );
}
