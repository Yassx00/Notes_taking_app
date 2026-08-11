import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    color: { type: String, default: '#E85A2A' },
    icon: { type: String, default: 'folder' }
  },
  { timestamps: true }
);

export default mongoose.model('Category', categorySchema);
