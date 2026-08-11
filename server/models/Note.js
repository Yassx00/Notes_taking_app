import mongoose from 'mongoose';

const checklistItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, default: '' },
    category: { type: String, default: 'General' },
    categoryColor: { type: String, default: '#E85A2A' },
    tags: [{ type: String }],
    pinned: { type: Boolean, default: false },
    favorite: { type: Boolean, default: false },
    color: { type: String, default: '#FFFDF9' }, // Note card background color accent
    checklist: [checklistItemSchema],
    // Position coordinates for visual canvas view
    canvasPosition: {
      x: { type: Number, default: 100 },
      y: { type: Number, default: 100 }
    },
    // Connections to other note IDs in the visual mindmap flow
    connectedTo: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Note', noteSchema);
