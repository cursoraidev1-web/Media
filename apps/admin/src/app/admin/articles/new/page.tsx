'use client';

import { ArticleForm } from '@/components/articles/ArticleForm';

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Create New Article</h1>
      <ArticleForm />
    </div>
  );
}
