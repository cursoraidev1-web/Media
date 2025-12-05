import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { Badge } from '@repo/ui';
import { CommentsList } from '@/components/comments/CommentsList';
import { CommentForm } from '@/components/comments/CommentForm';
import { getArticleBySlug, getArticles } from '@/lib/api';

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  // Get related articles
  const relatedData = await getArticles({
    categoryId: article.categoryId,
    limit: 3,
  });
  const relatedArticles = relatedData.data?.filter((a: any) => a.id !== article.id) || [];

  return (
    <div className="bg-gray-50 py-8">
      <Container>
        <div className="max-w-4xl mx-auto">
          <article className="bg-white rounded-lg shadow-lg p-8 mb-8">
            {/* Article Header */}
            <div className="mb-6">
              <Badge variant="primary" className="mb-3">
                {article.category?.name}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{article.title}</h1>
              <div className="flex items-center gap-4 text-gray-600 text-sm border-b pb-4">
                <span>By {article.author?.name}</span>
                <span>•</span>
                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                <span>•</span>
                <span>{article.readingTimeMinutes} min read</span>
                <span>•</span>
                <span>{article.viewCount} views</span>
              </div>
            </div>

            {/* Featured Image */}
            {article.featuredImageUrl && (
              <div className="mb-8">
                <div className="aspect-video w-full bg-gray-200 rounded-lg"></div>
              </div>
            )}

            {/* Article Body */}
            <div className="article-content prose prose-lg max-w-none">
              {article.body.split('\n\n').map((paragraph: string, i: number) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tagItem: any) => (
                    <Badge key={tagItem.tag.id} variant="default">
                      {tagItem.tag.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
              <div className="space-y-4">
                {relatedArticles.map((related: any) => (
                  <div key={related.id} className="border-b pb-4 last:border-0">
                    <h3 className="font-semibold hover:text-primary-600">
                      <a href={`/news/${related.slug}`}>{related.title}</a>
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(related.publishedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Comments</h2>
            <CommentForm articleId={article.id} />
            <CommentsList articleId={article.id} />
          </div>
        </div>
      </Container>
    </div>
  );
}
