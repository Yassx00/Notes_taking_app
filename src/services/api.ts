import type { Note, Category, Tag } from '../types';

const API_BASE = 'http://localhost:5000/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ message: res.statusText }));
      throw new Error(error.message || 'Request failed');
    }
    return res.json();
  } catch (err) {
    if (err instanceof TypeError && err.message.includes('fetch')) {
      throw new Error('Server is not running. Start the backend with: npm run server');
    }
    throw err;
  }
}

export const notesApi = {
  getAll: () => request<Note[]>('/notes'),
  getById: (id: string) => request<Note>(`/notes/${id}`),
  create: (note: Partial<Note>) =>
    request<Note>('/notes', { method: 'POST', body: JSON.stringify(note) }),
  update: (id: string, note: Partial<Note>) =>
    request<Note>(`/notes/${id}`, { method: 'PUT', body: JSON.stringify(note) }),
  delete: (id: string) =>
    request<{ message: string }>(`/notes/${id}`, { method: 'DELETE' }),
};

export const categoriesApi = {
  getAll: () => request<Category[]>('/categories'),
  create: (category: Partial<Category>) =>
    request<Category>('/categories', { method: 'POST', body: JSON.stringify(category) }),
  update: (id: string, category: Partial<Category>) =>
    request<Category>(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(category) }),
  delete: (id: string) =>
    request<{ message: string }>(`/categories/${id}`, { method: 'DELETE' }),
};

export const tagsApi = {
  getAll: () => request<Tag[]>('/tags'),
  create: (tag: Partial<Tag>) =>
    request<Tag>('/tags', { method: 'POST', body: JSON.stringify(tag) }),
  update: (id: string, tag: Partial<Tag>) =>
    request<Tag>(`/tags/${id}`, { method: 'PUT', body: JSON.stringify(tag) }),
  delete: (id: string) =>
    request<{ message: string }>(`/tags/${id}`, { method: 'DELETE' }),
};
