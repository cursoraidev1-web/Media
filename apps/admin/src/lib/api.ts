const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1';

function getAuthHeaders() {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error('Invalid credentials');
  }

  return res.json();
}

// Articles
export async function getArticles(params?: any) {
  const query = new URLSearchParams(params || {});
  const res = await fetch(`${API_BASE_URL}/admin/articles?${query}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function getArticle(id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/articles/${id}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch article');
  return res.json();
}

export async function createArticle(data: any) {
  const res = await fetch(`${API_BASE_URL}/admin/articles`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create article');
  return res.json();
}

export async function updateArticle(id: string, data: any) {
  const res = await fetch(`${API_BASE_URL}/admin/articles/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update article');
  return res.json();
}

export async function publishArticle(id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/articles/${id}/publish`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({}),
  });
  if (!res.ok) throw new Error('Failed to publish article');
  return res.json();
}

export async function deleteArticle(id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/articles/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to delete article');
  return res.json();
}

// Categories
export async function getCategories() {
  const res = await fetch(`${API_BASE_URL}/admin/categories`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

// Tags
export async function getTags() {
  const res = await fetch(`${API_BASE_URL}/admin/tags`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch tags');
  return res.json();
}

// Comments
export async function getComments(params?: any) {
  const query = new URLSearchParams(params || {});
  const res = await fetch(`${API_BASE_URL}/admin/comments?${query}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch comments');
  return res.json();
}

export async function approveComment(id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/comments/${id}/approve`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to approve comment');
  return res.json();
}

export async function rejectComment(id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/comments/${id}/reject`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to reject comment');
  return res.json();
}

// AI
export async function aiSuggestTitles(body: string) {
  const res = await fetch(`${API_BASE_URL}/admin/ai/suggest-title`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ body }),
  });
  if (!res.ok) throw new Error('Failed to generate titles');
  return res.json();
}

export async function aiSummarize(body: string, maxWords?: number) {
  const res = await fetch(`${API_BASE_URL}/admin/ai/summarize`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ body, maxWords }),
  });
  if (!res.ok) throw new Error('Failed to summarize');
  return res.json();
}

export async function aiGenerateSeo(body: string) {
  const res = await fetch(`${API_BASE_URL}/admin/ai/generate-seo`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ body }),
  });
  if (!res.ok) throw new Error('Failed to generate SEO');
  return res.json();
}

export async function aiSuggestTags(body: string) {
  const res = await fetch(`${API_BASE_URL}/admin/ai/suggest-tags`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ body }),
  });
  if (!res.ok) throw new Error('Failed to suggest tags');
  return res.json();
}

export async function getAnalyticsSummary(days: number = 30) {
  const res = await fetch(`${API_BASE_URL}/admin/analytics/summary?days=${days}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch analytics');
  return res.json();
}
