import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    url: { type: String, required: true },
    platform: {
      type: String,
      enum: ['youtube', 'instagram', 'facebook', 'other'],
      default: 'youtube',
    },
    thumbnail: { type: String, default: '' },
    views: { type: String, default: '0' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Video', videoSchema);
