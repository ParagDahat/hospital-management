import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema({
  medicine: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' },
  dosage: String,
  duration: String,
  notes: String,
  issuedAt: { type: Date, default: Date.now },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // doctor
}, { _id: false });

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: { type: String, enum: ['Male', 'Female', 'Other'], default: 'Male' },
  phone: String,
  address: String,
  complaint: String,
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  hospital: String,
  registrationDate: { type: String, required: true }, // YYYY-MM-DD (string) for easy "today" queries
  prescriptions: [prescriptionSchema]
}, { timestamps: true });

export default mongoose.model('Patient', patientSchema);
