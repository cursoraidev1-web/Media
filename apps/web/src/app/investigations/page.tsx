import { Container } from '@/components/layout/Container';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getArticles } from '@/lib/api';

export default async function InvestigationsPage() {
  const articlesData = await getArticles({ limit: 20 });
  // Filter for investigation articles
  const articles = articlesData.data?.filter((a: any) => a.isInvestigation) || [];

  return (
    <div className="bg-gray-50 py-8">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Investigations</h1>
          <p className="text-gray-600 text-lg">
            In-depth investigative journalism and special reports
          </p>
        </div>

        <div className="space-y-6">
          {articles.length === 0 ? (
            <p className="text-center text-gray-500 py-12">
              No investigation articles available at the moment.
            </p>
          ) : (
            articles.map((article: any) => <ArticleCard key={article.id} article={article} />)
          )}
        </div>
      </Container>
    </div>
  );
}
