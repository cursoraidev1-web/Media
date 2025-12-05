'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, Badge } from '@repo/ui';
import { getArticles, deleteArticle } from '@/lib/api';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const loadArticles = () => {
    setLoading(true);
    const params = filter !== 'all' ? { status: filter.toUpperCase() } : {};
    getArticles(params)
      .then((data) => setArticles(data.data || []))
      .catch((error) => console.error('Failed to load articles:', error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadArticles();
  }, [filter]);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteArticle(id);
        loadArticles();
      } catch (error) {
        alert('Failed to delete article');
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: any = {
      DRAFT: 'default',
      REVIEW: 'warning',
      PUBLISHED: 'success',
      SCHEDULED: 'primary',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {['all', 'draft', 'review', 'published', 'scheduled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <Link
          href="/admin/articles/new"
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + New Article
        </Link>
      </div>

      <Card>
        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : articles.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No articles found</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Title</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Category</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Author</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Views</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium">{article.title}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">{article.category?.name}</td>
                    <td className="px-4 py-3">{getStatusBadge(article.status)}</td>
                    <td className="px-4 py-3 text-sm">{article.author?.name}</td>
                    <td className="px-4 py-3 text-sm">{article.viewCount}</td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(article.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/articles/${article.id}`}
                        className="text-blue-600 hover:text-blue-700 mr-3 text-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
