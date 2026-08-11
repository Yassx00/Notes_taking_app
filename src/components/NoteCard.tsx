import { Pin, Heart, Edit3, Trash2, Check, Clock } from 'lucide-react';
import { useState } from 'react';
import type { Note, Category } from '../types';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  categories: Category[];
}

function getTimeAgo(dateString?: string): string {
  if (!dateString) return '';
  const diff = Date.now() - new Date(dateString).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export default function NoteCard({ note, onEdit, onDelete, onTogglePin, onToggleFavorite, categories }: NoteCardProps) {
  const [hovered, setHovered] = useState(false);
  const cat = categories.find(c => c.name === note.category);
  const catColor = cat?.color || note.categoryColor || '#8B8685';
  const completed = note.checklist.filter(c => c.completed).length;
  const total = note.checklist.length;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onEdit(note)}
      style={{
        background: note.color || 'var(--bg-card)',
        borderRadius: '16px', padding: '20px',
        border: '1px solid var(--border-light)', cursor: 'pointer',
        transition: 'all var(--transition-base)', position: 'relative', overflow: 'hidden',
        boxShadow: hovered ? 'var(--shadow-card-hover)' : 'var(--shadow-sm)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        animation: 'fadeIn 400ms ease-out both',
      }}
    >
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          padding: '4px 10px', borderRadius: 'var(--radius-full)',
          background: `${catColor}1F`, fontSize: '11px', fontWeight: 500, color: catColor,
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: catColor }} />
          {note.category}
        </span>

        {/* Actions (visible on hover) */}
        <div style={{
          display: 'flex', gap: '2px',
          opacity: hovered ? 1 : 0, transition: 'opacity var(--transition-fast)',
        }}>
          {[
            { icon: Pin, active: note.pinned, color: 'var(--primary)', onClick: () => onTogglePin(note._id!) },
            { icon: Heart, active: note.favorite, color: '#EF4444', onClick: () => onToggleFavorite(note._id!) },
            { icon: Edit3, active: false, color: 'var(--primary)', onClick: () => onEdit(note) },
            { icon: Trash2, active: false, color: '#EF4444', onClick: () => onDelete(note._id!) },
          ].map((action, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); action.onClick(); }} style={{
              width: '28px', height: '28px', borderRadius: 'var(--radius-sm)',
              border: 'none', background: 'transparent', cursor: 'pointer',
              color: action.active ? action.color : 'var(--text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'color var(--transition-fast)',
            }}>
              <action.icon size={14} fill={action.active ? 'currentColor' : 'none'} />
            </button>
          ))}
        </div>
      </div>

      {/* Pin indicator */}
      {note.pinned && (
        <div style={{
          position: 'absolute', top: '8px', right: '8px',
          color: 'var(--primary)', opacity: hovered ? 0 : 0.6,
          transition: 'opacity var(--transition-fast)',
        }}>
          <Pin size={14} fill="currentColor" style={{ transform: 'rotate(45deg)' }} />
        </div>
      )}

      {/* Title */}
      <h3 style={{
        fontWeight: 600, fontSize: '16px', color: 'var(--text-primary)',
        margin: '12px 0 6px', overflow: 'hidden', textOverflow: 'ellipsis',
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        lineHeight: 1.3,
      }}>
        {note.title}
      </h3>

      {/* Content Preview */}
      {note.content && (
        <p style={{
          fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6,
          overflow: 'hidden', textOverflow: 'ellipsis',
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical',
          marginBottom: '12px',
        }}>
          {note.content}
        </p>
      )}

      {/* Checklist Preview */}
      {total > 0 && (
        <div style={{ marginBottom: '12px' }}>
          {note.checklist.slice(0, 3).map(item => (
            <div key={item.id} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', marginBottom: '6px',
            }}>
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0,
                border: item.completed ? 'none' : '2px solid var(--border-medium)',
                background: item.completed ? 'var(--primary)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {item.completed && <Check size={10} color="#fff" strokeWidth={3} />}
              </div>
              <span style={{
                textDecoration: item.completed ? 'line-through' : 'none',
                color: item.completed ? 'var(--text-muted)' : 'var(--text-secondary)',
              }}>
                {item.text}
              </span>
            </div>
          ))}
          {total > 3 && (
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '26px' }}>
              +{total - 3} more
            </span>
          )}
          {/* Progress bar */}
          <div style={{
            height: '3px', background: 'var(--border-light)', borderRadius: 'var(--radius-full)',
            marginTop: '8px', overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', background: 'var(--primary)', borderRadius: 'var(--radius-full)',
              width: `${progress}%`, transition: 'width var(--transition-slow)',
            }} />
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-light)',
      }}>
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
          {note.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{
              padding: '2px 8px', borderRadius: 'var(--radius-full)', fontSize: '10px',
              fontWeight: 500, background: 'var(--primary-light)', color: 'var(--primary)',
            }}>
              #{tag}
            </span>
          ))}
          {note.tags.length > 3 && (
            <span style={{ fontSize: '10px', color: 'var(--text-light)' }}>+{note.tags.length - 3}</span>
          )}
        </div>
        <span style={{
          fontSize: '11px', color: 'var(--text-light)', display: 'flex',
          alignItems: 'center', gap: '4px',
        }}>
          <Clock size={11} />
          {getTimeAgo(note.updatedAt)}
        </span>
      </div>
    </div>
  );
}
