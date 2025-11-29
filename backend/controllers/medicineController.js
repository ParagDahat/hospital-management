import Medicine from '../models/Medicine.js';

export const addMedicine = async (req, res) => {
  let {name,generic,strength,type,company}=req.body
  const med = await Medicine.create({
    name,generic,strength,type,company
  });
  res.json(med);
};

export const getMedicines = async (req, res) => {
  const meds = await Medicine.find();
  res.json(meds);
};
