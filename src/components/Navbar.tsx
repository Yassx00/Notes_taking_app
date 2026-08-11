import { Search, Plus, LayoutGrid, Network, CalendarDays, Check } from 'lucide-react';
import type { ViewMode } from '../types';

interface NavbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNewNote: () => void;
  onGoToLanding: () => void;
}

const viewModes: { mode: ViewMode; icon: typeof LayoutGrid; label: string }[] = [
  { mode: 'grid', icon: LayoutGrid, label: 'Grid' },
  { mode: 'canvas', icon: Network, label: 'Canvas' },
  { mode: 'planner', icon: CalendarDays, label: 'Planner' },
];

export default function Navbar({ viewMode, onViewModeChange, searchQuery, onSearchChange, onNewNote, onGoToLanding }: NavbarProps) {
  return (
    <header style={{
      position: 'fixed', top: 0, right: 0, left: 'var(--sidebar-width)',
      height: 'var(--navbar-height)', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px', background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-light)',
    }}>
      {/* Logo */}
      <button onClick={onGoToLanding} style={{
        display: 'flex', alignItems: 'center', gap: '4px', border: 'none',
        background: 'transparent', cursor: 'pointer', padding: '4px',
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '20px', color: 'var(--text-primary)' }}>
          Noted
        </span>
        <Check size={16} style={{ color: 'var(--primary)', strokeWidth: 3 }} />
      </button>

      {/* View Mode Toggle */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '2px',
        background: 'var(--bg-canvas)', borderRadius: 'var(--radius-full)', padding: '4px',
      }}>
        {viewModes.map(({ mode, icon: Icon, label }) => (
          <button key={mode} onClick={() => onViewModeChange(mode)} style={{
            height: '36px', padding: '0 16px', display: 'flex', alignItems: 'center', gap: '6px',
            fontSize: '13px', fontWeight: 500, border: 'none', cursor: 'pointer',
            borderRadius: 'var(--radius-full)',
            background: viewMode === mode ? '#fff' : 'transparent',
            color: viewMode === mode ? 'var(--primary)' : 'var(--text-muted)',
            boxShadow: viewMode === mode ? 'var(--shadow-sm)' : 'none',
            transition: 'all var(--transition-fast)', fontFamily: 'inherit',
          }}>
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* Right section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Search */}
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{
            position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
            color: 'var(--text-light)', pointerEvents: 'none',
          }} />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            style={{
              width: '240px', padding: '9px 14px 9px 36px',
              borderRadius: 'var(--radius-full)', border: '1.5px solid transparent',
              background: 'var(--bg-canvas)', fontSize: '13px', fontFamily: 'inherit',
              color: 'var(--text-primary)', outline: 'none',
              transition: 'all var(--transition-base)',
            }}
            onFocus={e => {
              e.currentTarget.style.borderColor = 'var(--primary)';
              e.currentTarget.style.background = '#fff';
            }}
            onBlur={e => {
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.background = 'var(--bg-canvas)';
            }}
          />
        </div>

        {/* New Note */}
        <button onClick={onNewNote} className="btn btn-primary" style={{
          borderRadius: 'var(--radius-full)', padding: '9px 20px',
          fontSize: '13px', fontWeight: 600,
        }}>
          <Plus size={16} /> New Note
        </button>
      </div>
    </header>
  );
}
