import { useState, useEffect, useCallback } from 'react';
import './App.css';
import type { Note, Category, Tag, ViewMode, FilterOptions } from './types';
import { notesApi, categoriesApi, tagsApi } from './services/api';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import NoteCard from './components/NoteCard';
import NoteEditorModal from './components/NoteEditorModal';
import CanvasView from './components/CanvasView';
import PlannerView from './components/PlannerView';
import { StickyNote } from 'lucide-react';

// ─── Toast system ───────────────────────────────────────────
interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

function App() {
  // ─── Landing vs App view ──────────────────────────────────
  const [showLanding, setShowLanding] = useState(true);

  // ─── Data state ───────────────────────────────────────────
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);

  // ─── UI state ─────────────────────────────────────────────
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ─── Filter state ─────────────────────────────────────────
  const [filter, setFilter] = useState<FilterOptions>({
    search: '',
    category: null,
    tag: null,
    showPinnedOnly: false,
    showFavoritesOnly: false,
  });

  // ─── Toast helpers ────────────────────────────────────────
  const addToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  // ─── Data fetching ────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [notesData, catsData, tagsData] = await Promise.all([
        notesApi.getAll(),
        categoriesApi.getAll(),
        tagsApi.getAll(),
      ]);
      setNotes(notesData);
      setCategories(catsData);
      setTags(tagsData);
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Failed to fetch data', 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  // Fetch data when entering the app
  useEffect(() => {
    if (!showLanding) {
      fetchData();
    }
  }, [showLanding, fetchData]);

  // ─── Note CRUD ────────────────────────────────────────────
  const handleSaveNote = async (noteData: Partial<Note>) => {
    try {
      if (noteData._id) {
        // Update existing note
        const updated = await notesApi.update(noteData._id, noteData);
        setNotes(prev => prev.map(n => n._id === updated._id ? updated : n));
        addToast('Note updated successfully');
      } else {
        // Create new note
        const created = await notesApi.create(noteData);
        setNotes(prev => [created, ...prev]);
        addToast('Note created successfully');
      }
      setShowEditor(false);
      setEditingNote(null);
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Failed to save note', 'error');
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      await notesApi.delete(id);
      setNotes(prev => prev.filter(n => n._id !== id));
      addToast('Note deleted', 'info');
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Failed to delete note', 'error');
    }
  };

  const handleTogglePin = async (id: string) => {
    const note = notes.find(n => n._id === id);
    if (!note) return;
    try {
      const updated = await notesApi.update(id, { pinned: !note.pinned });
      setNotes(prev => prev.map(n => n._id === id ? updated : n));
      addToast(updated.pinned ? 'Note pinned' : 'Note unpinned', 'info');
    } catch (err) {
      addToast('Failed to update pin', 'error');
    }
  };

  const handleToggleFavorite = async (id: string) => {
    const note = notes.find(n => n._id === id);
    if (!note) return;
    try {
      const updated = await notesApi.update(id, { favorite: !note.favorite });
      setNotes(prev => prev.map(n => n._id === id ? updated : n));
      addToast(updated.favorite ? 'Added to favorites' : 'Removed from favorites', 'info');
    } catch (err) {
      addToast('Failed to update favorite', 'error');
    }
  };

  const handleUpdateNote = async (id: string, updates: Partial<Note>) => {
    try {
      const updated = await notesApi.update(id, updates);
      setNotes(prev => prev.map(n => n._id === id ? updated : n));
    } catch (err) {
      addToast('Failed to update note', 'error');
    }
  };

  // ─── Category CRUD ────────────────────────────────────────
  const handleCreateCategory = async (name: string, color: string) => {
    try {
      const created = await categoriesApi.create({ name, color, icon: 'folder' });
      setCategories(prev => [...prev, created]);
      addToast(`Category "${name}" created`);
    } catch (err) {
      addToast('Failed to create category', 'error');
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await categoriesApi.delete(id);
      setCategories(prev => prev.filter(c => c._id !== id));
      addToast('Category deleted', 'info');
    } catch (err) {
      addToast('Failed to delete category', 'error');
    }
  };

  // ─── Tag CRUD ─────────────────────────────────────────────
  const handleCreateTag = async (name: string, color: string) => {
    try {
      const created = await tagsApi.create({ name, color });
      setTags(prev => [...prev, created]);
      addToast(`Tag "#${name}" created`);
    } catch (err) {
      addToast('Failed to create tag', 'error');
    }
  };

  const handleDeleteTag = async (id: string) => {
    try {
      await tagsApi.delete(id);
      setTags(prev => prev.filter(t => t._id !== id));
      addToast('Tag deleted', 'info');
    } catch (err) {
      addToast('Failed to delete tag', 'error');
    }
  };

  // ─── Filter logic ─────────────────────────────────────────
  const handleFilterChange = (partial: Partial<FilterOptions>) => {
    setFilter(prev => ({ ...prev, ...partial }));
  };

  const filteredNotes = notes.filter(note => {
    // Search
    if (filter.search) {
      const q = filter.search.toLowerCase();
      const matchTitle = note.title.toLowerCase().includes(q);
      const matchContent = note.content.toLowerCase().includes(q);
      const matchTags = note.tags.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchContent && !matchTags) return false;
    }
    // Category
    if (filter.category && note.category !== filter.category) return false;
    // Tag
    if (filter.tag && !note.tags.includes(filter.tag)) return false;
    // Pinned only
    if (filter.showPinnedOnly && !note.pinned) return false;
    // Favorites only
    if (filter.showFavoritesOnly && !note.favorite) return false;
    return true;
  });

  // Sort: pinned first, then by updatedAt
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
  });

  // Counts for sidebar
  const pinnedCount = notes.filter(n => n.pinned).length;
  const favoriteCount = notes.filter(n => n.favorite).length;

  // ─── Editor handlers ─────────────────────────────────────
  const openNewNote = () => {
    setEditingNote(null);
    setShowEditor(true);
  };

  const openEditNote = (note: Note) => {
    setEditingNote(note);
    setShowEditor(true);
  };

  const closeEditor = () => {
    setShowEditor(false);
    setEditingNote(null);
  };

  // ─── Landing Page ─────────────────────────────────────────
  if (showLanding) {
    return <LandingPage onEnterApp={() => setShowLanding(false)} />;
  }

  // ─── Main App ─────────────────────────────────────────────
  return (
    <div className="app">
      {/* Sidebar */}
      <Sidebar
        categories={categories}
        tags={tags}
        activeFilter={filter}
        onFilterChange={handleFilterChange}
        noteCount={notes.length}
        pinnedCount={pinnedCount}
        favoriteCount={favoriteCount}
        onCreateCategory={handleCreateCategory}
        onDeleteCategory={handleDeleteCategory}
        onCreateTag={handleCreateTag}
        onDeleteTag={handleDeleteTag}
      />

      {/* Main content area */}
      <div className="app-main">
        {/* Navbar */}
        <Navbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          searchQuery={filter.search}
          onSearchChange={(search) => handleFilterChange({ search })}
          onNewNote={openNewNote}
          onGoToLanding={() => setShowLanding(true)}
        />

        {/* Content */}
        <div className="app-content">
          {loading ? (
            <div className="empty-state">
              <div className="empty-state-icon" style={{ animation: 'spin 1s linear infinite' }}>
                <StickyNote size={28} />
              </div>
              <h3>Loading your notes...</h3>
              <p>Connecting to the server</p>
            </div>
          ) : viewMode === 'grid' ? (
            sortedNotes.length > 0 ? (
              <div className="notes-grid">
                {sortedNotes.map(note => (
                  <NoteCard
                    key={note._id}
                    note={note}
                    onEdit={openEditNote}
                    onDelete={handleDeleteNote}
                    onTogglePin={handleTogglePin}
                    onToggleFavorite={handleToggleFavorite}
                    categories={categories}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <StickyNote size={28} />
                </div>
                <h3>
                  {filter.search || filter.category || filter.tag || filter.showPinnedOnly || filter.showFavoritesOnly
                    ? 'No notes match your filters'
                    : 'No notes yet'}
                </h3>
                <p>
                  {filter.search || filter.category || filter.tag || filter.showPinnedOnly || filter.showFavoritesOnly
                    ? 'Try adjusting your search or filter criteria.'
                    : 'Click "New Note" to create your first note and start organizing your thoughts.'}
                </p>
              </div>
            )
          ) : viewMode === 'canvas' ? (
            <CanvasView
              notes={sortedNotes}
              categories={categories}
              onEditNote={openEditNote}
              onUpdateNote={handleUpdateNote}
            />
          ) : (
            <PlannerView
              notes={sortedNotes}
              categories={categories}
              onEditNote={openEditNote}
            />
          )}
        </div>
      </div>

      {/* Note Editor Modal */}
      {showEditor && (
        <NoteEditorModal
          note={editingNote}
          categories={categories}
          tags={tags}
          onSave={handleSaveNote}
          onClose={closeEditor}
        />
      )}

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map(toast => (
            <div key={toast.id} className={`toast toast-${toast.type}`}>
              {toast.type === 'success' && '✓'}
              {toast.type === 'error' && '✕'}
              {toast.type === 'info' && 'ℹ'}
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
