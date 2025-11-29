import Patient from '../models/Patient.js';
import Medicine from '../models/Medicine.js';

// helper: get today's date string YYYY-MM-DD
const todayString = () => new Date().toISOString().split('T')[0];

// Admin: register patient for today
export const registerPatient = async (req, res) => {
  const { name, age, gender, phone, address, hospital, doctorId, complaint } = req.body;
  if (!name || !doctorId || !hospital) return res.status(400).json({ msg: 'Name, doctorId & hospital required' });

  const patient = await Patient.create({
    name, age, gender, phone, address, complaint, doctorId, hospital, registrationDate: todayString()
  });

  res.json(patient);
};

// Admin: list all patients (optionally filter by date)
export const getAllPatients = async (req, res) => {
  const { date } = req.query; // optional YYYY-MM-DD
  const filter = {};
  if (date) filter.registrationDate = date;
  const patients = await Patient.find(filter).populate('doctorId', 'name specialization').populate('prescriptions.medicine');
  res.json(patients);
};

// Admin: get today's patients across hospitals
export const getTodaysPatientsAdmin = async (req, res) => {
  const patients = await Patient.find({ registrationDate: todayString() }).populate('doctorId', 'name').populate('prescriptions.medicine');
  res.json(patients);
};

// Doctor: get today's patients assigned to logged doctor
export const getTodayPatientsForDoctor = async (req, res) => {
  const patients = await Patient.find({ registrationDate: todayString(), doctorId: req.user._id })
    .populate('doctorId', 'name').populate('prescriptions.medicine');
  res.json(patients);
};

// Doctor: get single patient (only if assigned)
export const getPatientForDoctor = async (req, res) => {
  const patient = await Patient.findById(req.params.id).populate('doctorId', 'name').populate('prescriptions.medicine');
  if (!patient) return res.status(404).json({ msg: 'Patient not found' });
  if (String(patient.doctorId._id) !== String(req.user._id)) return res.status(403).json({ msg: 'Access denied' });
  res.json(patient);
};

// Doctor: add one or many prescriptions to a patient
export const addPrescriptionsToPatient = async (req, res) => {
  const patient = await Patient.findById(req.params.id);
  if (!patient) return res.status(404).json({ msg: 'Patient not found' });
  if (String(patient.doctorId) !== String(req.user._id)) return res.status(403).json({ msg: 'Access denied' });

  const { prescriptions } = req.body;
  if (!Array.isArray(prescriptions) || prescriptions.length === 0) {
    return res.status(400).json({ msg: 'Prescriptions array required' });
  }

  // validate medicine ids optionally
  for (const p of prescriptions) {
    if (!p.medicine) return res.status(400).json({ msg: 'medicine id required for each prescription' });
    // optional: check medicine exists
    const med = await Medicine.findById(p.medicine);
    if (!med) return res.status(400).json({ msg: `Medicine not found: ${p.medicine}` });
    patient.prescriptions.push({
      medicine: p.medicine,
      dosage: p.dosage || '',
      duration: p.duration || '',
      notes: p.notes || '',
      issuedBy: req.user._id
    });
  }

  await patient.save();
  const populated = await Patient.findById(patient._id).populate('prescriptions.medicine').populate('doctorId', 'name');
  res.json(populated);
};
