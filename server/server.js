import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '.env') });

import Note from './models/Note.js';
import Category from './models/Category.js';
import Tag from './models/Tag.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

let dbConnected = false;

// In-memory fallback storage
let memNotes = [];
let memCategories = [];
let memTags = [];
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/noted');
    dbConnected = true;
    console.log('✅ MongoDB connected');
    await seedData();
  } catch (err) {
    console.warn('⚠️  MongoDB not available, using in-memory storage:', err.message);
    dbConnected = false;
    seedMemoryData();
  }
}

// Seed default data for MongoDB
async function seedData() {
  const catCount = await Category.countDocuments();
  if (catCount === 0) {
    await Category.insertMany([
      { name: 'General', color: '#8B8685', icon: 'folder' },
      { name: 'Web Design', color: '#E85A2A', icon: 'palette' },
      { name: 'Daily Planner', color: '#4CAF50', icon: 'calendar' },
      { name: 'Learn Facts', color: '#2196F3', icon: 'book-open' },
      { name: 'Ideas', color: '#9C27B0', icon: 'lightbulb' },
      { name: 'Work', color: '#FF9800', icon: 'briefcase' },
    ]);
    console.log('📁 Default categories seeded');
  }

  const tagCount = await Tag.countDocuments();
  if (tagCount === 0) {
    await Tag.insertMany([
      { name: 'urgent', color: '#EF4444' },
      { name: 'ideas', color: '#8B5CF6' },
      { name: 'study', color: '#3B82F6' },
      { name: 'personal', color: '#10B981' },
      { name: 'project', color: '#F59E0B' },
    ]);
    console.log('🏷️  Default tags seeded');
  }

  const noteCount = await Note.countDocuments();
  if (noteCount === 0) {
    const notes = await Note.insertMany([
      {
        title: 'Web design',
        content: 'Responsive layouts, color theory, typography fundamentals. Modern CSS Grid and Flexbox patterns for clean UI.',
        category: 'Web Design', categoryColor: '#E85A2A',
        tags: ['ideas', 'study'], color: '#FFF5EE',
        checklist: [
          { id: 'c1', text: 'Study CSS Grid', completed: true },
          { id: 'c2', text: 'Practice Flexbox', completed: false },
          { id: 'c3', text: 'Learn animations', completed: false },
        ],
        canvasPosition: { x: 80, y: 100 },
      },
      {
        title: 'Plan your day',
        content: 'Morning routine, afternoon tasks, evening review. Prioritize most important tasks first.',
        category: 'Daily Planner', categoryColor: '#4CAF50',
        tags: ['personal'], color: '#F0FFF0', pinned: true,
        checklist: [
          { id: 'c4', text: 'Morning exercise', completed: true },
          { id: 'c5', text: 'Review emails', completed: true },
          { id: 'c6', text: 'Team standup', completed: false },
          { id: 'c7', text: 'Deep work block', completed: false },
        ],
        canvasPosition: { x: 450, y: 80 },
      },
      {
        title: 'Write Notes',
        content: 'Capture ideas quickly. Review and organize weekly. Use tags for easy retrieval.',
        category: 'General', categoryColor: '#8B8685',
        tags: ['ideas'], color: '#FFFDF9',
        checklist: [],
        canvasPosition: { x: 350, y: 350 },
      },
      {
        title: 'Learn facts',
        content: 'Spaced repetition for better retention. Active recall beats passive reading. Connect new info to existing knowledge.',
        category: 'Learn Facts', categoryColor: '#2196F3',
        tags: ['study'], color: '#F0F8FF',
        checklist: [
          { id: 'c8', text: 'Read chapter 5', completed: false },
          { id: 'c9', text: 'Make flashcards', completed: false },
        ],
        canvasPosition: { x: 700, y: 280 },
      },
    ]);
    // Connect: Web design -> Write Notes -> Plan your day -> Learn facts
    notes[0].connectedTo = [notes[2]._id.toString()];
    notes[2].connectedTo = [notes[1]._id.toString()];
    notes[1].connectedTo = [notes[3]._id.toString()];
    await Promise.all(notes.map(n => n.save()));
    console.log('📝 Sample notes seeded');
  }
}

// Seed in-memory fallback
function seedMemoryData() {
  memCategories = [
    { _id: genId(), name: 'General', color: '#8B8685', icon: 'folder' },
    { _id: genId(), name: 'Web Design', color: '#E85A2A', icon: 'palette' },
    { _id: genId(), name: 'Daily Planner', color: '#4CAF50', icon: 'calendar' },
    { _id: genId(), name: 'Learn Facts', color: '#2196F3', icon: 'book-open' },
    { _id: genId(), name: 'Ideas', color: '#9C27B0', icon: 'lightbulb' },
    { _id: genId(), name: 'Work', color: '#FF9800', icon: 'briefcase' },
  ];
  memTags = [
    { _id: genId(), name: 'urgent', color: '#EF4444' },
    { _id: genId(), name: 'ideas', color: '#8B5CF6' },
    { _id: genId(), name: 'study', color: '#3B82F6' },
    { _id: genId(), name: 'personal', color: '#10B981' },
    { _id: genId(), name: 'project', color: '#F59E0B' },
  ];
  const n1id = genId(), n2id = genId(), n3id = genId(), n4id = genId();
  const now = new Date().toISOString();
  memNotes = [
    {
      _id: n1id, title: 'Web design',
      content: 'Responsive layouts, color theory, typography fundamentals. Modern CSS Grid and Flexbox patterns for clean UI.',
      category: 'Web Design', categoryColor: '#E85A2A', tags: ['ideas', 'study'], color: '#FFF5EE',
      pinned: false, favorite: false,
      checklist: [{ id: 'c1', text: 'Study CSS Grid', completed: true }, { id: 'c2', text: 'Practice Flexbox', completed: false }, { id: 'c3', text: 'Learn animations', completed: false }],
      canvasPosition: { x: 80, y: 100 }, connectedTo: [n3id], createdAt: now, updatedAt: now,
    },
    {
      _id: n2id, title: 'Plan your day',
      content: 'Morning routine, afternoon tasks, evening review. Prioritize most important tasks first.',
      category: 'Daily Planner', categoryColor: '#4CAF50', tags: ['personal'], color: '#F0FFF0',
      pinned: true, favorite: false,
      checklist: [{ id: 'c4', text: 'Morning exercise', completed: true }, { id: 'c5', text: 'Review emails', completed: true }, { id: 'c6', text: 'Team standup', completed: false }, { id: 'c7', text: 'Deep work block', completed: false }],
      canvasPosition: { x: 450, y: 80 }, connectedTo: [n4id], createdAt: now, updatedAt: now,
    },
    {
      _id: n3id, title: 'Write Notes',
      content: 'Capture ideas quickly. Review and organize weekly. Use tags for easy retrieval.',
      category: 'General', categoryColor: '#8B8685', tags: ['ideas'], color: '#FFFDF9',
      pinned: false, favorite: false, checklist: [],
      canvasPosition: { x: 350, y: 350 }, connectedTo: [n2id], createdAt: now, updatedAt: now,
    },
    {
      _id: n4id, title: 'Learn facts',
      content: 'Spaced repetition for better retention. Active recall beats passive reading. Connect new info to existing knowledge.',
      category: 'Learn Facts', categoryColor: '#2196F3', tags: ['study'], color: '#F0F8FF',
      pinned: false, favorite: false,
      checklist: [{ id: 'c8', text: 'Read chapter 5', completed: false }, { id: 'c9', text: 'Make flashcards', completed: false }],
      canvasPosition: { x: 700, y: 280 }, connectedTo: [], createdAt: now, updatedAt: now,
    },
  ];
  console.log('💾 In-memory data seeded');
}

// ============ NOTES ROUTES ============
app.get('/api/notes', async (req, res) => {
  try {
    if (dbConnected) {
      const notes = await Note.find().sort({ pinned: -1, updatedAt: -1 });
      return res.json(notes);
    }
    const sorted = [...memNotes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || new Date(b.updatedAt) - new Date(a.updatedAt));
    res.json(sorted);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/notes/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const note = await Note.findById(req.params.id);
      if (!note) return res.status(404).json({ message: 'Note not found' });
      return res.json(note);
    }
    const note = memNotes.find(n => n._id === req.params.id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    res.json(note);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/notes', async (req, res) => {
  try {
    const data = {
      title: req.body.title || 'Untitled',
      content: req.body.content || '',
      category: req.body.category || 'General',
      categoryColor: req.body.categoryColor || '#8B8685',
      tags: req.body.tags || [],
      pinned: req.body.pinned || false,
      favorite: req.body.favorite || false,
      color: req.body.color || '#FFFDF9',
      checklist: req.body.checklist || [],
      canvasPosition: req.body.canvasPosition || { x: 100 + Math.random() * 400, y: 100 + Math.random() * 300 },
      connectedTo: req.body.connectedTo || [],
    };
    if (dbConnected) {
      const note = await Note.create(data);
      return res.status(201).json(note);
    }
    const now = new Date().toISOString();
    const note = { _id: genId(), ...data, createdAt: now, updatedAt: now };
    memNotes.push(note);
    res.status(201).json(note);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.put('/api/notes/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!note) return res.status(404).json({ message: 'Note not found' });
      return res.json(note);
    }
    const idx = memNotes.findIndex(n => n._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Note not found' });
    memNotes[idx] = { ...memNotes[idx], ...req.body, updatedAt: new Date().toISOString() };
    res.json(memNotes[idx]);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete('/api/notes/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const note = await Note.findByIdAndDelete(req.params.id);
      if (!note) return res.status(404).json({ message: 'Note not found' });
      return res.json({ message: 'Note deleted' });
    }
    const idx = memNotes.findIndex(n => n._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Note not found' });
    memNotes.splice(idx, 1);
    res.json({ message: 'Note deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ============ CATEGORIES ROUTES ============
app.get('/api/categories', async (req, res) => {
  try {
    if (dbConnected) {
      const cats = await Category.find().sort({ name: 1 });
      return res.json(cats);
    }
    res.json([...memCategories].sort((a, b) => a.name.localeCompare(b.name)));
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/categories', async (req, res) => {
  try {
    if (dbConnected) {
      const cat = await Category.create(req.body);
      return res.status(201).json(cat);
    }
    const cat = { _id: genId(), name: req.body.name, color: req.body.color || '#E85A2A', icon: req.body.icon || 'folder' };
    memCategories.push(cat);
    res.status(201).json(cat);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.put('/api/categories/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!cat) return res.status(404).json({ message: 'Category not found' });
      return res.json(cat);
    }
    const idx = memCategories.findIndex(c => c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Category not found' });
    memCategories[idx] = { ...memCategories[idx], ...req.body };
    res.json(memCategories[idx]);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete('/api/categories/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const cat = await Category.findByIdAndDelete(req.params.id);
      if (!cat) return res.status(404).json({ message: 'Category not found' });
      return res.json({ message: 'Category deleted' });
    }
    const idx = memCategories.findIndex(c => c._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Category not found' });
    memCategories.splice(idx, 1);
    res.json({ message: 'Category deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ============ TAGS ROUTES ============
app.get('/api/tags', async (req, res) => {
  try {
    if (dbConnected) {
      const tags = await Tag.find().sort({ name: 1 });
      return res.json(tags);
    }
    res.json([...memTags].sort((a, b) => a.name.localeCompare(b.name)));
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/tags', async (req, res) => {
  try {
    if (dbConnected) {
      const tag = await Tag.create(req.body);
      return res.status(201).json(tag);
    }
    const tag = { _id: genId(), name: req.body.name, color: req.body.color || '#E85A2A' };
    memTags.push(tag);
    res.status(201).json(tag);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.put('/api/tags/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const tag = await Tag.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!tag) return res.status(404).json({ message: 'Tag not found' });
      return res.json(tag);
    }
    const idx = memTags.findIndex(t => t._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Tag not found' });
    memTags[idx] = { ...memTags[idx], ...req.body };
    res.json(memTags[idx]);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

app.delete('/api/tags/:id', async (req, res) => {
  try {
    if (dbConnected) {
      const tag = await Tag.findByIdAndDelete(req.params.id);
      if (!tag) return res.status(404).json({ message: 'Tag not found' });
      return res.json({ message: 'Tag deleted' });
    }
    const idx = memTags.findIndex(t => t._id === req.params.id);
    if (idx === -1) return res.status(404).json({ message: 'Tag not found' });
    memTags.splice(idx, 1);
    res.json({ message: 'Tag deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Noted API Server running on http://localhost:${PORT}`);
    console.log(`   Database: ${dbConnected ? 'MongoDB' : 'In-Memory (fallback)'}\n`);
  });
});
