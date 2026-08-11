import { useState } from 'react';
import { StickyNote, Pin, Heart, Plus, ChevronDown, ChevronRight, X } from 'lucide-react';
import type { Category, Tag, FilterOptions } from '../types';

interface SidebarProps {
  categories: Category[];
  tags: Tag[];
  activeFilter: FilterOptions;
  onFilterChange: (filter: Partial<FilterOptions>) => void;
  noteCount: number;
  pinnedCount: number;
  favoriteCount: number;
  onCreateCategory: (name: string, color: string) => void;
  onDeleteCategory: (id: string) => void;
  onCreateTag: (name: string, color: string) => void;
  onDeleteTag: (id: string) => void;
}

const PRESET_COLORS = ['#E85A2A', '#4CAF50', '#2196F3', '#9C27B0', '#FF9800', '#EF4444'];

export default function Sidebar({
  categories, tags, activeFilter, onFilterChange,
  noteCount, pinnedCount, favoriteCount,
  onCreateCategory, onDeleteCategory, onCreateTag, onDeleteTag,
}: SidebarProps) {
  const [catsOpen, setCatsOpen] = useState(true);
  const [tagsOpen, setTagsOpen] = useState(true);
  const [showAddCat, setShowAddCat] = useState(false);
  const [showAddTag, setShowAddTag] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('#E85A2A');
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#8B5CF6');
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [hoveredTag, setHoveredTag] = useState<string | null>(null);

  const quickFilters = [
    { label: 'All Notes', icon: StickyNote, count: noteCount, filter: { showPinnedOnly: false, showFavoritesOnly: false, category: null, tag: null } },
    { label: 'Pinned', icon: Pin, count: pinnedCount, filter: { showPinnedOnly: true, showFavoritesOnly: false } },
    { label: 'Favorites', icon: Heart, count: favoriteCount, filter: { showFavoritesOnly: true, showPinnedOnly: false } },
  ];

  const isQuickActive = (f: typeof quickFilters[0]) => {
    if (f.label === 'All Notes') return !activeFilter.showPinnedOnly && !activeFilter.showFavoritesOnly && !activeFilter.category && !activeFilter.tag;
    if (f.label === 'Pinned') return activeFilter.showPinnedOnly;
    if (f.label === 'Favorites') return activeFilter.showFavoritesOnly;
    return false;
  };

  const handleAddCat = () => {
    if (newCatName.trim()) {
      onCreateCategory(newCatName.trim(), newCatColor);
      setNewCatName(''); setShowAddCat(false);
    }
  };

  const handleAddTag = () => {
    if (newTagName.trim()) {
      onCreateTag(newTagName.trim(), newTagColor);
      setNewTagName(''); setShowAddTag(false);
    }
  };

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, width: 'var(--sidebar-width)', height: '100vh',
      background: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-light)',
      display: 'flex', flexDirection: 'column', zIndex: 50, overflowY: 'auto',
      paddingTop: 'calc(var(--navbar-height) + 16px)', padding: '0 16px 24px',
    }}>
      <div style={{ paddingTop: 'calc(var(--navbar-height) + 16px)' }}>
        {/* Quick Filters */}
        <div style={{ marginBottom: '28px' }}>
          <span style={{
            fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600,
            letterSpacing: '1.2px', textTransform: 'uppercase', padding: '0 12px',
            display: 'block', marginBottom: '8px',
          }}>Quick Filters</span>
          {quickFilters.map(f => {
            const active = isQuickActive(f);
            return (
              <button key={f.label} onClick={() => onFilterChange(f.filter)} style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 12px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                border: 'none', background: active ? 'var(--primary-light)' : 'transparent',
                color: active ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: '14px', fontWeight: active ? 500 : 400, fontFamily: 'inherit',
                transition: 'all var(--transition-fast)',
              }}>
                <f.icon size={16} />
                {f.label}
                <span style={{
                  marginLeft: 'auto', fontSize: '12px', padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: active ? 'var(--primary)' : 'var(--bg-canvas)',
                  color: active ? '#fff' : 'var(--text-muted)',
                }}>{f.count}</span>
              </button>
            );
          })}
        </div>

        {/* Categories */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', marginBottom: '8px' }}>
            <button onClick={() => setCatsOpen(!catsOpen)} style={{
              display: 'flex', alignItems: 'center', gap: '6px', border: 'none', background: 'none',
              cursor: 'pointer', fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600,
              letterSpacing: '1.2px', textTransform: 'uppercase', padding: 0, fontFamily: 'inherit',
            }}>
              {catsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              Categories
            </button>
            <button onClick={() => setShowAddCat(!showAddCat)} style={{
              border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)',
              padding: '2px', borderRadius: 'var(--radius-sm)', transition: 'color var(--transition-fast)',
            }}>
              <Plus size={14} />
            </button>
          </div>

          {catsOpen && (
            <div>
              {categories.map(cat => {
                const active = activeFilter.category === cat.name;
                return (
                  <button
                    key={cat._id}
                    onClick={() => onFilterChange({ category: active ? null : cat.name })}
                    onMouseEnter={() => setHoveredCat(cat._id!)}
                    onMouseLeave={() => setHoveredCat(null)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '8px 12px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                      border: 'none', background: active ? 'var(--primary-light)' : 'transparent',
                      color: active ? 'var(--primary)' : 'var(--text-secondary)',
                      fontSize: '14px', fontFamily: 'inherit', transition: 'all var(--transition-fast)',
                    }}
                  >
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                    <span style={{ flex: 1, textAlign: 'left' }}>{cat.name}</span>
                    {hoveredCat === cat._id && (
                      <X size={14} style={{ color: 'var(--text-light)', cursor: 'pointer' }}
                        onClick={e => { e.stopPropagation(); onDeleteCategory(cat._id!); }} />
                    )}
                  </button>
                );
              })}

              {showAddCat && (
                <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input className="input" placeholder="Category name" value={newCatName}
                    onChange={e => setNewCatName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddCat()}
                    style={{ padding: '6px 10px', fontSize: '13px' }} />
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {PRESET_COLORS.map(c => (
                      <button key={c} onClick={() => setNewCatColor(c)} style={{
                        width: '20px', height: '20px', borderRadius: '50%', background: c,
                        border: newCatColor === c ? '2px solid var(--text-primary)' : '2px solid transparent',
                        cursor: 'pointer', padding: 0,
                      }} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-primary btn-sm" onClick={handleAddCat} style={{ flex: 1, fontSize: '12px' }}>Add</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setShowAddCat(false)} style={{ fontSize: '12px' }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', marginBottom: '8px' }}>
            <button onClick={() => setTagsOpen(!tagsOpen)} style={{
              display: 'flex', alignItems: 'center', gap: '6px', border: 'none', background: 'none',
              cursor: 'pointer', fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600,
              letterSpacing: '1.2px', textTransform: 'uppercase', padding: 0, fontFamily: 'inherit',
            }}>
              {tagsOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              Tags
            </button>
            <button onClick={() => setShowAddTag(!showAddTag)} style={{
              border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)',
              padding: '2px', borderRadius: 'var(--radius-sm)',
            }}>
              <Plus size={14} />
            </button>
          </div>

          {tagsOpen && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {tags.map(tag => {
                const active = activeFilter.tag === tag.name;
                return (
                  <button
                    key={tag._id}
                    onClick={() => onFilterChange({ tag: active ? null : tag.name })}
                    onMouseEnter={() => setHoveredTag(tag._id!)}
                    onMouseLeave={() => setHoveredTag(null)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '7px 12px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
                      border: 'none', borderLeft: `3px solid ${active ? tag.color : 'transparent'}`,
                      background: active ? `${tag.color}18` : 'transparent',
                      color: active ? tag.color : 'var(--text-secondary)',
                      fontSize: '13px', fontFamily: 'inherit', fontWeight: active ? 500 : 400,
                      transition: 'all var(--transition-fast)',
                    }}
                  >
                    <span style={{ flex: 1, textAlign: 'left' }}>#{tag.name}</span>
                    {hoveredTag === tag._id && (
                      <X size={12} style={{ color: 'var(--text-light)', cursor: 'pointer' }}
                        onClick={e => { e.stopPropagation(); onDeleteTag(tag._id!); }} />
                    )}
                  </button>
                );
              })}

              {showAddTag && (
                <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input className="input" placeholder="Tag name" value={newTagName}
                    onChange={e => setNewTagName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddTag()}
                    style={{ padding: '6px 10px', fontSize: '13px' }} />
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {PRESET_COLORS.map(c => (
                      <button key={c} onClick={() => setNewTagColor(c)} style={{
                        width: '20px', height: '20px', borderRadius: '50%', background: c,
                        border: newTagColor === c ? '2px solid var(--text-primary)' : '2px solid transparent',
                        cursor: 'pointer', padding: 0,
                      }} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn btn-primary btn-sm" onClick={handleAddTag} style={{ flex: 1, fontSize: '12px' }}>Add</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setShowAddTag(false)} style={{ fontSize: '12px' }}>Cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
