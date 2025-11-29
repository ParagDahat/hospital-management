import User from '../models/User.js';

export const createDoctor = async (req, res) => {
  const { name, email, password, specialization, phone, hospital } = req.body;
  if (!name || !email) return res.status(400).json({ msg: 'Name and email required' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ msg: 'Doctor email already exists' });

  const doc = await User.create({
    name, email, password: password || "doc123", role: 'doctor', specialization, phone, hospital
  });

  
  res.json({ doctor: { id: doc._id, name: doc.name, email: doc.email, specialization: doc.specialization, hospital: doc.hospital } });
};

export const getDoctors = async (req, res) => {
  const doctors = await User.find({ role: 'doctor' }).select('-password');
  res.json(doctors);
};
