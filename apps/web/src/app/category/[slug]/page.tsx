import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getCategoryBySlug, getArticlesByCategory } from '@/lib/api';

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const [category, articlesData] = await Promise.all([
    getCategoryBySlug(params.slug),
    getArticlesByCategory(params.slug),
  ]);

  if (!category) {
    notFound();
  }

  const articles = articlesData.data || [];

  return (
    <div className="bg-gray-50 py-8">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
          {category.description && (
            <p className="text-gray-600 text-lg">{category.description}</p>
          )}
        </div>

        <div className="space-y-6">
          {articles.length === 0 ? (
            <p className="text-center text-gray-500 py-12">
              No articles found in this category.
            </p>
          ) : (
            articles.map((article: any) => <ArticleCard key={article.id} article={article} />)
          )}
        </div>
      </Container>
    </div>
  );
}
