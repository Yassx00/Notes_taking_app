import { useState, useEffect } from 'react';
import { X, Plus, Pin, Heart, Check, Trash2, Palette } from 'lucide-react';
import type { Note, Category, Tag, ChecklistItem } from '../types';

interface NoteEditorModalProps {
  note: Note | null;
  categories: Category[];
  tags: Tag[];
  onSave: (note: Partial<Note>) => void;
  onClose: () => void;
}

const CARD_COLORS = [
  '#FFFDF9', '#FFF5EE', '#F0FFF0', '#F0F8FF',
  '#FFF8E1', '#F3E5F5', '#FBE9E7', '#E8F5E9',
];

export default function NoteEditorModal({ note, categories, tags, onSave, onClose }: NoteEditorModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [pinned, setPinned] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [color, setColor] = useState('#FFFDF9');
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [newItem, setNewItem] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category);
      setSelectedTags(note.tags);
      setPinned(note.pinned);
      setFavorite(note.favorite);
      setColor(note.color);
      setChecklist(note.checklist);
    }
  }, [note]);

  const handleSave = () => {
    const data: Partial<Note> = {
      title: title || 'Untitled',
      content, category, tags: selectedTags,
      pinned, favorite, color, checklist,
      categoryColor: categories.find(c => c.name === category)?.color || '#8B8685',
    };
    if (note?._id) data._id = note._id;
    onSave(data);
  };

  const addChecklistItem = () => {
    if (newItem.trim()) {
      setChecklist([...checklist, { id: Date.now().toString(), text: newItem.trim(), completed: false }]);
      setNewItem('');
    }
  };

  const toggleCheck = (id: string) => {
    setChecklist(checklist.map(c => c.id === id ? { ...c, completed: !c.completed } : c));
  };

  const removeCheck = (id: string) => {
    setChecklist(checklist.filter(c => c.id !== id));
  };

  const toggleTag = (tagName: string) => {
    setSelectedTags(prev => prev.includes(tagName) ? prev.filter(t => t !== tagName) : [...prev, tagName]);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: '640px', width: '90vw', maxHeight: '85vh',
        background: 'var(--bg-card)', borderRadius: '20px',
        boxShadow: 'var(--shadow-xl)', display: 'flex', flexDirection: 'column',
        overflow: 'hidden', animation: 'fadeInScale 300ms ease-out',
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
            {note ? 'Edit Note' : 'New Note'}
          </h2>
          <button onClick={onClose} className="btn btn-icon btn-ghost">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {/* Title */}
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Give your note a title..."
            style={{
              width: '100%', fontSize: '22px', fontWeight: 600, border: 'none',
              background: 'transparent', padding: '0 0 16px', fontFamily: 'inherit',
              borderBottom: '1.5px solid var(--border-light)', outline: 'none',
              color: 'var(--text-primary)',
            }}
          />

          {/* Content */}
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Start writing your thoughts..."
            style={{
              width: '100%', minHeight: '120px', marginTop: '16px', border: 'none',
              background: 'transparent', resize: 'vertical', outline: 'none',
              fontSize: '14px', fontFamily: 'inherit', color: 'var(--text-primary)',
              lineHeight: 1.7,
            }}
          />

          {/* Checklist */}
          <div style={{ marginTop: '20px' }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: '8px',
            }}>
              <span style={{ fontWeight: 600, fontSize: '14px' }}>Checklist</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {checklist.filter(c => c.completed).length}/{checklist.length} done
              </span>
            </div>

            {checklist.map(item => (
              <div key={item.id} style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 0', borderBottom: '1px solid var(--border-light)',
              }}>
                <button onClick={() => toggleCheck(item.id)} style={{
                  width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                  border: item.completed ? 'none' : '2px solid var(--border-medium)',
                  background: item.completed ? 'var(--primary)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  {item.completed && <Check size={12} color="#fff" strokeWidth={3} />}
                </button>
                <span style={{
                  flex: 1, fontSize: '14px',
                  textDecoration: item.completed ? 'line-through' : 'none',
                  color: item.completed ? 'var(--text-muted)' : 'var(--text-primary)',
                }}>{item.text}</span>
                <button onClick={() => removeCheck(item.id)} style={{
                  border: 'none', background: 'none', cursor: 'pointer',
                  color: 'var(--text-light)', padding: '2px',
                }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '8px', marginTop: '8px', alignItems: 'center' }}>
              <input
                value={newItem}
                onChange={e => setNewItem(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addChecklistItem()}
                placeholder="Add checklist item..."
                className="input"
                style={{ flex: 1, padding: '8px 12px', fontSize: '13px' }}
              />
              <button onClick={addChecklistItem} className="btn btn-icon btn-ghost" style={{ flexShrink: 0 }}>
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Category Picker */}
          <div style={{ marginTop: '20px' }}>
            <span style={{ fontWeight: 600, fontSize: '14px', display: 'block', marginBottom: '8px' }}>Category</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat._id} onClick={() => setCategory(cat.name)} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '8px 16px', borderRadius: 'var(--radius-full)',
                  border: `1.5px solid ${category === cat.name ? cat.color : 'var(--border-light)'}`,
                  background: category === cat.name ? `${cat.color}1F` : 'transparent',
                  cursor: 'pointer', fontSize: '13px', fontWeight: category === cat.name ? 500 : 400,
                  color: category === cat.name ? cat.color : 'var(--text-secondary)',
                  fontFamily: 'inherit', transition: 'all var(--transition-fast)',
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color }} />
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Tags Picker */}
          <div style={{ marginTop: '20px' }}>
            <span style={{ fontWeight: 600, fontSize: '14px', display: 'block', marginBottom: '8px' }}>Tags</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {tags.map(tag => {
                const active = selectedTags.includes(tag.name);
                return (
                  <button key={tag._id} onClick={() => toggleTag(tag.name)} style={{
                    padding: '6px 14px', borderRadius: 'var(--radius-full)',
                    border: `1.5px solid ${active ? tag.color : 'transparent'}`,
                    background: active ? `${tag.color}1F` : 'var(--bg-canvas)',
                    cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit',
                    color: active ? tag.color : 'var(--text-secondary)',
                    transition: 'all var(--transition-fast)',
                  }}>
                    #{tag.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Picker */}
          <div style={{ marginTop: '20px' }}>
            <span style={{
              fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px',
              marginBottom: '8px',
            }}>
              <Palette size={15} /> Card Color
            </span>
            <div style={{ display: 'flex', gap: '10px' }}>
              {CARD_COLORS.map(c => (
                <button key={c} onClick={() => setColor(c)} style={{
                  width: '32px', height: '32px', borderRadius: '50%', background: c,
                  border: '2px solid var(--border-light)', cursor: 'pointer',
                  outline: color === c ? '2px solid var(--primary)' : 'none',
                  outlineOffset: '2px', transform: color === c ? 'scale(1.1)' : 'scale(1)',
                  transition: 'all var(--transition-fast)', padding: 0,
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 24px', borderTop: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'var(--bg-sidebar)',
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setPinned(!pinned)} className="btn btn-ghost btn-sm" style={{
              color: pinned ? 'var(--primary)' : 'var(--text-muted)',
            }}>
              <Pin size={15} fill={pinned ? 'currentColor' : 'none'} /> {pinned ? 'Pinned' : 'Pin'}
            </button>
            <button onClick={() => setFavorite(!favorite)} className="btn btn-ghost btn-sm" style={{
              color: favorite ? '#EF4444' : 'var(--text-muted)',
            }}>
              <Heart size={15} fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Favorited' : 'Favorite'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={onClose} className="btn btn-secondary btn-sm">Cancel</button>
            <button onClick={handleSave} className="btn btn-primary btn-sm">
              <Check size={15} /> Save Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
