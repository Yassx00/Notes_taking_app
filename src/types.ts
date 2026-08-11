export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Note {
  _id?: string;
  title: string;
  content: string;
  category: string;
  categoryColor: string;
  tags: string[];
  pinned: boolean;
  favorite: boolean;
  color: string;
  checklist: ChecklistItem[];
  canvasPosition: { x: number; y: number };
  connectedTo: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  _id?: string;
  name: string;
  color: string;
  icon: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Tag {
  _id?: string;
  name: string;
  color: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ViewMode = 'grid' | 'canvas' | 'planner';

export interface FilterOptions {
  search: string;
  category: string | null;
  tag: string | null;
  showPinnedOnly: boolean;
  showFavoritesOnly: boolean;
}
