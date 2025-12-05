import { Container } from '@/components/layout/Container';
import { ArticleCard } from '@/components/articles/ArticleCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TrendingList } from '@/components/sidebar/TrendingList';
import { NewsletterBox } from '@/components/sidebar/NewsletterBox';
import { AdSlot } from '@/components/sidebar/AdSlot';
import { getArticles, getCategories } from '@/lib/api';

export default async function HomePage() {
  const [articlesData, categories] = await Promise.all([
    getArticles({ limit: 20 }),
    getCategories(),
  ]);

  const articles = articlesData.data || [];
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 7);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-primary-600 text-white py-2">
        <Container>
          <p className="text-center text-sm">
            Breaking: Latest news and updates from Nigeria and around the world
          </p>
        </Container>
      </div>

      <Container className="py-8">
        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-12">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              {featuredArticle.featuredImageUrl && (
                <div className="aspect-video w-full bg-gray-200"></div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-primary-600 uppercase">
                    {featuredArticle.category?.name}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-500">
                    {new Date(featuredArticle.publishedAt).toLocaleDateString()}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  <a href={`/news/${featuredArticle.slug}`} className="hover:text-primary-600">
                    {featuredArticle.title}
                  </a>
                </h1>
                {featuredArticle.excerpt && (
                  <p className="text-lg text-gray-600 mb-4">{featuredArticle.excerpt}</p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>By {featuredArticle.author?.name}</span>
                  <span>•</span>
                  <span>{featuredArticle.readingTimeMinutes} min read</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <SectionHeading>Latest News</SectionHeading>
            <div className="space-y-6">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AdSlot location="SIDEBAR" />
            <TrendingList />
            <NewsletterBox />
          </div>
        </div>

        {/* Category Sections */}
        {categories.slice(0, 4).map((category) => (
          <div key={category.id} className="mt-12">
            <SectionHeading>
              {category.name}
              <a
                href={`/category/${category.slug}`}
                className="text-sm font-normal text-primary-600 hover:text-primary-700 ml-4"
              >
                View all →
              </a>
            </SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles
                .filter((a) => a.categoryId === category.id)
                .slice(0, 3)
                .map((article) => (
                  <ArticleCard key={article.id} article={article} variant="grid" />
                ))}
            </div>
          </div>
        ))}
      </Container>
    </div>
  );
}
