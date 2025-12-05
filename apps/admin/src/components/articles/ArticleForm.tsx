'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, Button } from '@repo/ui';
import {
  createArticle,
  updateArticle,
  publishArticle,
  getCategories,
  getTags,
  aiSuggestTitles,
  aiSummarize,
  aiGenerateSeo,
  aiSuggestTags,
} from '@/lib/api';

export function ArticleForm({ article }: { article?: any }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: article?.title || '',
    slug: article?.slug || '',
    excerpt: article?.excerpt || '',
    body: article?.body || '',
    categoryId: article?.categoryId || '',
    featuredImageUrl: article?.featuredImageUrl || '',
    seoTitle: article?.seoTitle || '',
    seoDescription: article?.seoDescription || '',
    isInvestigation: article?.isInvestigation || false,
    status: article?.status || 'DRAFT',
    tags: article?.tags?.map((t: any) => t.tagId) || [],
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState('');

  useEffect(() => {
    Promise.all([getCategories(), getTags()]).then(([cats, allTags]) => {
      setCategories(cats);
      setTags(allTags);
    });
  }, []);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (article) {
        await updateArticle(article.id, formData);
      } else {
        await createArticle(formData);
      }
      router.push('/admin/articles');
    } catch (error) {
      alert('Failed to save article');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePublish = async () => {
    if (article && confirm('Publish this article?')) {
      try {
        await publishArticle(article.id);
        router.push('/admin/articles');
      } catch (error) {
        alert('Failed to publish article');
      }
    }
  };

  const handleAiSuggestTitles = async () => {
    if (!formData.body) return alert('Please write some content first');
    setAiLoading('titles');
    try {
      const result = await aiSuggestTitles(formData.body);
      if (result.titles?.length > 0) {
        setFormData((prev) => ({ ...prev, title: result.titles[0] }));
        alert('Titles suggested! Check console for all options.');
        console.log('Suggested titles:', result.titles);
      }
    } catch (error) {
      alert('Failed to generate titles');
    } finally {
      setAiLoading('');
    }
  };

  const handleAiSummarize = async () => {
    if (!formData.body) return alert('Please write some content first');
    setAiLoading('summarize');
    try {
      const result = await aiSummarize(formData.body);
      setFormData((prev) => ({ ...prev, excerpt: result.summary }));
    } catch (error) {
      alert('Failed to summarize');
    } finally {
      setAiLoading('');
    }
  };

  const handleAiGenerateSeo = async () => {
    if (!formData.body) return alert('Please write some content first');
    setAiLoading('seo');
    try {
      const result = await aiGenerateSeo(formData.body);
      setFormData((prev) => ({
        ...prev,
        seoTitle: result.seoTitle,
        seoDescription: result.seoDescription,
      }));
    } catch (error) {
      alert('Failed to generate SEO');
    } finally {
      setAiLoading('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <h3 className="text-lg font-semibold mb-4">Basic Information</h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title</label>
            <div className="flex gap-2">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAiSuggestTitles}
                isLoading={aiLoading === 'titles'}
              >
                AI Suggest
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Slug (optional)</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Excerpt</label>
            <div className="space-y-2">
              <textarea
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAiSummarize}
                isLoading={aiLoading === 'summarize'}
              >
                AI Summarize
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Body</label>
            <textarea
              name="body"
              value={formData.body}
              onChange={handleChange}
              rows={15}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Featured Image URL</label>
            <input
              type="url"
              name="featuredImageUrl"
              value={formData.featuredImageUrl}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isInvestigation"
              checked={formData.isInvestigation}
              onChange={handleChange}
              className="w-4 h-4"
            />
            <label className="text-sm font-medium">Mark as Investigation</label>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">SEO</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAiGenerateSeo}
            isLoading={aiLoading === 'seo'}
          >
            AI Generate SEO
          </Button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">SEO Title</label>
            <input
              type="text"
              name="seoTitle"
              value={formData.seoTitle}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">SEO Description</label>
            <textarea
              name="seoDescription"
              value={formData.seoDescription}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" variant="primary" isLoading={isLoading}>
          {article ? 'Update Article' : 'Create Article'}
        </Button>
        {article && article.status !== 'PUBLISHED' && (
          <Button type="button" variant="secondary" onClick={handlePublish}>
            Publish Now
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/admin/articles')}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
