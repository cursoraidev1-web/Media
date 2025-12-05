'use client';

import { useEffect, useState } from 'react';
import { ArticleForm } from '@/components/articles/ArticleForm';
import { getArticle } from '@/lib/api';

export default function EditArticlePage({ params }: { params: { id: string } }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArticle(params.id)
      .then(setArticle)
      .catch((error) => console.error('Failed to load article:', error))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!article) {
    return <div className="text-center py-12">Article not found</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Article</h1>
      <ArticleForm article={article} />
    </div>
  );
}
