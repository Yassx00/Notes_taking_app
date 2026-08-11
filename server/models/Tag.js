import mongoose from 'mongoose';

const tagSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    color: { type: String, default: '#E85A2A' },
  },
  { timestamps: true }
);

export default mongoose.model('Tag', tagSchema);
