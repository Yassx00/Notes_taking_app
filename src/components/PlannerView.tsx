import { useState } from 'react';
import { ChevronLeft, ChevronRight, Sun, Sunset, Moon, Check, Edit3 } from 'lucide-react';
import type { Note, Category } from '../types';

interface PlannerViewProps {
  notes: Note[];
  categories: Category[];
  onEditNote: (note: Note) => void;
}

const PERIODS = [
  { name: 'Morning', icon: Sun, color: '#FF9800', hours: ['6:00', '7:00', '8:00', '9:00', '10:00', '11:00'] },
  { name: 'Afternoon', icon: Sunset, color: '#E85A2A', hours: ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00'] },
  { name: 'Evening', icon: Moon, color: '#5C6BC0', hours: ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00'] },
];

function formatDate(date: Date) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return {
    dayName: days[date.getDay()],
    full: `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`,
  };
}

export default function PlannerView({ notes, categories, onEditNote }: PlannerViewProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { dayName, full } = formatDate(selectedDate);

  const shiftDay = (dir: number) => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + dir);
    setSelectedDate(d);
  };

  // Distribute notes across time slots round-robin
  const noteSlots: Record<string, Note | null> = {};
  const allHours = PERIODS.flatMap(p => p.hours);
  notes.forEach((note, i) => {
    const hour = allHours[i % allHours.length];
    if (hour) noteSlots[hour] = note;
  });

  const totalTasks = notes.reduce((s, n) => s + n.checklist.length, 0);
  const completedTasks = notes.reduce((s, n) => s + n.checklist.filter(c => c.completed).length, 0);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', animation: 'fadeIn 400ms ease-out' }}>
      {/* Date Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px',
        marginBottom: '32px',
      }}>
        <button onClick={() => shiftDay(-1)} className="btn btn-icon btn-ghost">
          <ChevronLeft size={20} />
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '24px' }}>{dayName}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{full}</div>
        </div>
        <button onClick={() => shiftDay(1)} className="btn btn-icon btn-ghost">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Time Periods */}
      {PERIODS.map(period => {
        const PeriodIcon = period.icon;
        return (
          <div key={period.name} style={{ marginBottom: '32px' }}>
            {/* Section Header */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              marginBottom: '16px', paddingBottom: '8px',
              borderBottom: '1px solid var(--border-light)',
            }}>
              <PeriodIcon size={20} style={{ color: period.color }} />
              <span style={{ fontWeight: 600, fontSize: '16px', color: 'var(--text-primary)' }}>{period.name}</span>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                {period.hours[0]} – {period.hours[period.hours.length - 1]}
              </span>
            </div>

            {/* Time Slots */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {period.hours.map(hour => {
                const note = noteSlots[hour];
                const cat = note ? categories.find(c => c.name === note.category) : null;
                const catColor = cat?.color || note?.categoryColor || '#8B8685';

                return (
                  <div key={hour} style={{ display: 'flex', gap: '16px', alignItems: 'stretch', minHeight: '48px' }}>
                    {/* Time label + line */}
                    <div style={{
                      width: '56px', flexShrink: 0, display: 'flex', flexDirection: 'column',
                      alignItems: 'center', position: 'relative',
                    }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>{hour}</span>
                      <div style={{
                        flex: 1, width: '1px', background: 'var(--border-light)',
                        marginTop: '4px',
                      }} />
                    </div>

                    {/* Content */}
                    {note ? (
                      <div
                        onClick={() => onEditNote(note)}
                        style={{
                          flex: 1, display: 'flex', gap: '12px',
                          background: note.color || 'var(--bg-card)', borderRadius: 'var(--radius-md)',
                          padding: '14px 16px', border: '1px solid var(--border-light)',
                          boxShadow: 'var(--shadow-sm)', cursor: 'pointer',
                          transition: 'all var(--transition-base)', marginBottom: '4px',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                          e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}
                      >
                        {/* Color bar */}
                        <div style={{ width: '3px', borderRadius: 'var(--radius-full)', background: catColor, flexShrink: 0 }} />

                        {/* Content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '2px' }}>{note.title}</div>
                          <p style={{
                            fontSize: '13px', color: 'var(--text-secondary)',
                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                          }}>{note.content}</p>
                          {note.checklist.length > 0 && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                              <Check size={12} style={{
                                color: note.checklist.filter(c => c.completed).length / note.checklist.length > 0.5 ? 'var(--accent-mint)' : 'var(--primary)',
                              }} />
                              <span style={{
                                fontSize: '12px',
                                color: note.checklist.filter(c => c.completed).length / note.checklist.length > 0.5 ? 'var(--accent-mint)' : 'var(--primary)',
                              }}>
                                {note.checklist.filter(c => c.completed).length}/{note.checklist.length} done
                              </span>
                            </div>
                          )}
                          {note.tags.length > 0 && (
                            <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                              {note.tags.slice(0, 2).map(t => (
                                <span key={t} style={{
                                  padding: '2px 8px', borderRadius: 'var(--radius-full)',
                                  fontSize: '10px', background: 'var(--primary-light)', color: 'var(--primary)',
                                }}>#{t}</span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Edit */}
                        <button onClick={e => { e.stopPropagation(); onEditNote(note); }} style={{
                          border: 'none', background: 'none', cursor: 'pointer',
                          color: 'var(--text-light)', padding: '4px', alignSelf: 'flex-start',
                        }}>
                          <Edit3 size={14} />
                        </button>
                      </div>
                    ) : (
                      <div style={{
                        flex: 1, borderRadius: 'var(--radius-md)', padding: '12px',
                        border: '1.5px dashed var(--border-light)', color: 'var(--text-light)',
                        fontSize: '13px', fontStyle: 'italic', display: 'flex', alignItems: 'center',
                        marginBottom: '4px',
                      }}>
                        Free time
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Summary */}
      <div style={{
        marginTop: '32px', padding: '24px', background: 'var(--bg-sidebar)',
        borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)',
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '16px', marginBottom: '16px' }}>
          Today's Summary
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {[
            { label: 'Total Notes', value: notes.length, color: 'var(--primary)' },
            { label: 'Completed', value: completedTasks, color: 'var(--accent-mint)' },
            { label: 'Pending', value: totalTasks - completedTasks, color: 'var(--accent-amber)' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: 'var(--bg-card)', borderRadius: 'var(--radius-md)',
              padding: '16px', textAlign: 'center', border: '1px solid var(--border-light)',
            }}>
              <div style={{ fontSize: '24px', fontWeight: 700, color: stat.color, fontFamily: 'var(--font-display)' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
