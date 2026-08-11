import { useState, useRef, useCallback, useEffect } from 'react';
import { Edit3 } from 'lucide-react';
import type { Note, Category } from '../types';

interface CanvasViewProps {
  notes: Note[];
  categories: Category[];
  onEditNote: (note: Note) => void;
  onUpdateNote: (id: string, updates: Partial<Note>) => void;
}

export default function CanvasView({ notes, categories, onEditNote, onUpdateNote }: CanvasViewProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [dragging, setDragging] = useState(false);

  // Initialize positions from notes
  useEffect(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    notes.forEach(n => {
      if (n._id) pos[n._id] = n.canvasPosition || { x: 100, y: 100 };
    });
    setPositions(pos);
  }, [notes]);

  const CARD_W = 220;
  const CARD_H = 140;

  const handleMouseDown = useCallback((e: React.MouseEvent, noteId: string) => {
    e.preventDefault();
    const pos = positions[noteId];
    if (!pos) return;
    dragRef.current = { id: noteId, offsetX: e.clientX - pos.x, offsetY: e.clientY - pos.y };
    setDragging(true);
  }, [positions]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragRef.current) return;
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;
    const x = e.clientX - dragRef.current.offsetX;
    const y = e.clientY - dragRef.current.offsetY;
    setPositions(prev => ({
      ...prev,
      [dragRef.current!.id]: { x: Math.max(0, x), y: Math.max(0, y) },
    }));
  }, []);

  const handleMouseUp = useCallback(() => {
    if (dragRef.current) {
      const id = dragRef.current.id;
      const pos = positions[id];
      if (pos) onUpdateNote(id, { canvasPosition: pos });
      dragRef.current = null;
      setDragging(false);
    }
  }, [positions, onUpdateNote]);

  // Build connection paths
  const paths: { d: string; key: string }[] = [];
  notes.forEach(note => {
    if (!note._id || !note.connectedTo) return;
    note.connectedTo.forEach(targetId => {
      const srcPos = positions[note._id!];
      const tgtPos = positions[targetId];
      if (!srcPos || !tgtPos) return;
      const sx = srcPos.x + CARD_W / 2;
      const sy = srcPos.y + CARD_H / 2;
      const tx = tgtPos.x + CARD_W / 2;
      const ty = tgtPos.y + CARD_H / 2;
      const cp1x = sx + (tx - sx) * 0.5;
      const cp1y = sy;
      const cp2x = sx + (tx - sx) * 0.5;
      const cp2y = ty;
      paths.push({
        key: `${note._id}-${targetId}`,
        d: `M ${sx} ${sy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${tx} ${ty}`,
      });
    });
  });

  return (
    <div
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{
        position: 'relative', width: '100%',
        height: 'calc(100vh - var(--navbar-height) - 48px)',
        borderRadius: 'var(--radius-lg)', overflow: 'hidden',
        border: '1px solid var(--border-light)',
        background: 'var(--bg-canvas)',
        backgroundImage: 'radial-gradient(circle, #E0DAD0 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        cursor: dragging ? 'grabbing' : 'default',
        userSelect: dragging ? 'none' : 'auto',
      }}
    >
      {/* SVG Connections */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
        {paths.map(p => (
          <g key={p.key}>
            <path d={p.d} stroke="var(--primary)" strokeWidth="2" fill="none" opacity="0.25" strokeDasharray="6 4" />
          </g>
        ))}
      </svg>

      {/* Note Cards */}
      {notes.map(note => {
        if (!note._id) return null;
        const pos = positions[note._id] || { x: 100, y: 100 };
        const cat = categories.find(c => c.name === note.category);
        const catColor = cat?.color || note.categoryColor || '#8B8685';
        const completed = note.checklist.filter(c => c.completed).length;
        const total = note.checklist.length;

        return (
          <div
            key={note._id}
            onMouseDown={e => handleMouseDown(e, note._id!)}
            style={{
              position: 'absolute', left: `${pos.x}px`, top: `${pos.y}px`,
              width: `${CARD_W}px`, zIndex: 2,
              background: note.color || 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)',
              padding: '16px', cursor: dragging ? 'grabbing' : 'grab',
              border: '1px solid var(--border-light)',
              transition: dragging ? 'none' : 'box-shadow var(--transition-base)',
            }}
          >
            {/* Category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: catColor }} />
              <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-muted)' }}>{note.category}</span>
            </div>

            {/* Title */}
            <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px', color: 'var(--text-primary)' }}>
              {note.title}
            </div>

            {/* Content preview */}
            <p style={{
              fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5,
              overflow: 'hidden', textOverflow: 'ellipsis',
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
              marginBottom: '8px',
            }}>
              {note.content}
            </p>

            {/* Checklist mini */}
            {total > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{
                  flex: 1, height: '3px', background: 'var(--border-light)',
                  borderRadius: 'var(--radius-full)', overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%', background: 'var(--primary)',
                    width: `${total > 0 ? (completed / total) * 100 : 0}%`,
                    borderRadius: 'var(--radius-full)',
                  }} />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{completed}/{total}</span>
              </div>
            )}

            {/* Edit button */}
            <button
              onClick={e => { e.stopPropagation(); onEditNote(note); }}
              onMouseDown={e => e.stopPropagation()}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                border: 'none', background: 'var(--primary-light)', color: 'var(--primary)',
                cursor: 'pointer', padding: '4px 10px', borderRadius: 'var(--radius-full)',
                fontSize: '11px', fontWeight: 500, fontFamily: 'inherit',
              }}
            >
              <Edit3 size={12} /> Edit
            </button>
          </div>
        );
      })}

      {/* Canvas info */}
      <div style={{
        position: 'absolute', bottom: '12px', left: '12px', zIndex: 5,
        fontSize: '12px', color: 'var(--text-muted)', padding: '8px 12px',
        background: 'rgba(255,253,249,0.85)', borderRadius: 'var(--radius-md)',
        backdropFilter: 'blur(8px)',
      }}>
        Canvas View • Drag to rearrange • Click Edit to modify
      </div>
    </div>
  );
}
