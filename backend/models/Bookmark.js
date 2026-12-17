const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    category: { type: String, default: 'General', trim: true },
    note: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Bookmark', bookmarkSchema);