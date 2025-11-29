import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  generic: String,
  strength: String,
  type: { type: String, enum: ['Tablet', 'Syrup', 'Injection', 'Other'], default: 'Tablet' },
  company: String
}, { timestamps: true });

export default mongoose.model('Medicine', medicineSchema);
