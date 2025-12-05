const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1';

export async function getArticles(params?: {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  tag?: string;
}) {
  const query = new URLSearchParams();
  if (params?.page) query.set('page', params.page.toString());
  if (params?.limit) query.set('limit', params.limit.toString());
  if (params?.categoryId) query.set('categoryId', params.categoryId);
  if (params?.search) query.set('search', params.search);
  if (params?.tag) query.set('tag', params.tag);

  const res = await fetch(`${API_BASE_URL}/articles?${query}`, { next: { revalidate: 60 } });
  if (!res.ok) return { data: [], total: 0 };
  return res.json();
}

export async function getArticleBySlug(slug: string) {
  const res = await fetch(`${API_BASE_URL}/articles/${slug}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${API_BASE_URL}/categories`, { cache: 'force-cache' });
  if (!res.ok) return [];
  return res.json();
}

export async function getCategoryBySlug(slug: string) {
  const res = await fetch(`${API_BASE_URL}/categories/${slug}`, { next: { revalidate: 300 } });
  if (!res.ok) return null;
  return res.json();
}

export async function getArticlesByCategory(slug: string, page: number = 1) {
  const res = await fetch(`${API_BASE_URL}/categories/${slug}/articles?page=${page}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return { data: [], total: 0 };
  return res.json();
}

export async function getTags() {
  const res = await fetch(`${API_BASE_URL}/tags`, { cache: 'force-cache' });
  if (!res.ok) return [];
  return res.json();
}

export async function getComments(articleId: string) {
  const res = await fetch(`${API_BASE_URL}/articles/${articleId}/comments`, {
    next: { revalidate: 30 },
  });
  if (!res.ok) return [];
  return res.json();
}

export async function submitComment(articleId: string, data: {
  userName: string;
  userEmail: string;
  body: string;
}) {
  const res = await fetch(`${API_BASE_URL}/articles/${articleId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function getActiveAd(location: string) {
  const res = await fetch(`${API_BASE_URL}/ads/slots/${location}`, { next: { revalidate: 300 } });
  if (!res.ok) return null;
  return res.json();
}

export async function recordPageView(path: string, articleId?: string) {
  await fetch(`${API_BASE_URL}/analytics/page-view`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, articleId, isUnique: false }),
  });
}
