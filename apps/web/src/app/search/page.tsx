import { Container } from '@/components/layout/Container';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { getArticles } from '@/lib/api';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q || '';
  const articlesData = query ? await getArticles({ search: query }) : { data: [] };
  const articles = articlesData.data || [];

  return (
    <div className="bg-gray-50 py-8">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Search Results</h1>
          <form method="get" className="max-w-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                name="q"
                defaultValue={query}
                placeholder="Search articles..."
                className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div className="mb-4">
            <p className="text-gray-600">
              {articles.length} result{articles.length !== 1 ? 's' : ''} for "{query}"
            </p>
          </div>
        )}

        <div className="space-y-6">
          {articles.length === 0 && query ? (
            <p className="text-center text-gray-500 py-12">
              No articles found. Try a different search term.
            </p>
          ) : (
            articles.map((article: any) => <ArticleCard key={article.id} article={article} />)
          )}
        </div>
      </Container>
    </div>
  );
}
