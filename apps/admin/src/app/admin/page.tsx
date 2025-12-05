'use client';

import { useEffect, useState } from 'react';
import { Card } from '@repo/ui';
import { getArticles, getComments, getAnalyticsSummary } from '@/lib/api';
import Link from 'next/link';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalArticles: 0,
    draftArticles: 0,
    pendingComments: 0,
    totalViews: 0,
  });
  const [latestArticles, setLatestArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getArticles({ limit: 5 }),
      getArticles({ status: 'DRAFT' }),
      getComments({ status: 'PENDING' }),
      getAnalyticsSummary(),
    ])
      .then(([articlesData, draftsData, commentsData, analyticsData]) => {
        setStats({
          totalArticles: analyticsData.totalArticles || 0,
          draftArticles: draftsData.total || 0,
          pendingComments: commentsData.total || 0,
          totalViews: analyticsData.totalViews || 0,
        });
        setLatestArticles(articlesData.data || []);
      })
      .catch((error) => console.error('Failed to load dashboard data:', error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-3xl font-bold text-blue-600 mb-2">{stats.totalArticles}</div>
          <div className="text-gray-600 text-sm">Total Articles</div>
        </Card>
        <Card>
          <div className="text-3xl font-bold text-yellow-600 mb-2">{stats.draftArticles}</div>
          <div className="text-gray-600 text-sm">Draft Articles</div>
        </Card>
        <Card>
          <div className="text-3xl font-bold text-green-600 mb-2">{stats.pendingComments}</div>
          <div className="text-gray-600 text-sm">Pending Comments</div>
        </Card>
        <Card>
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {stats.totalViews.toLocaleString()}
          </div>
          <div className="text-gray-600 text-sm">Total Views</div>
        </Card>
      </div>

      {/* Latest Articles */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Latest Articles</h2>
          <Link href="/admin/articles" className="text-blue-600 hover:text-blue-700 text-sm">
            View all →
          </Link>
        </div>
        <div className="space-y-4">
          {latestArticles.map((article) => (
            <div key={article.id} className="border-b pb-4 last:border-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold hover:text-blue-600">
                    <Link href={`/admin/articles/${article.id}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {article.category?.name} • {article.status} •{' '}
                    {new Date(article.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm text-gray-600">{article.viewCount} views</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/articles/new"
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 text-center"
          >
            <div className="text-2xl mb-2">📝</div>
            <div className="font-semibold">New Article</div>
          </Link>
          <Link
            href="/admin/comments"
            className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 text-center"
          >
            <div className="text-2xl mb-2">💬</div>
            <div className="font-semibold">Review Comments</div>
          </Link>
          <Link
            href="/admin/media"
            className="p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 text-center"
          >
            <div className="text-2xl mb-2">🖼️</div>
            <div className="font-semibold">Upload Media</div>
          </Link>
        </div>
      </Card>
    </div>
  );
}
