import Bank from "../models/Bank.js";

export const getBanks = async (req, res, next) => {
  try {
    const banks = await Bank.find().sort({ name: 1 });
    res.json(banks);
  } catch (err) {
    next(err);
  }
};

export const getBankById = async (req, res, next) => {
  try {
    const bank = await Bank.findById(req.params.id);
    if (!bank) return res.status(404).json({ message: "Bank not found" });
    res.json(bank);
  } catch (err) {
    next(err);
  }
};

export const createBank = async (req, res, next) => {
  try {
    const { name, website } = req.body;
    const logo = req.file?.path;
    const bank = await Bank.create({ name, logo, website });
    res.status(201).json(bank);
  } catch (err) {
    next(err);
  }
};

export const updateBank = async (req, res, next) => {
  try {
    const { name, website } = req.body;
    const logo = req.file?.path;
    const bank = await Bank.findByIdAndUpdate(
      req.params.id,
      { ...(name && { name }), ...(website !== undefined && { website }), ...(logo && { logo }) },
      { new: true }
    );
    if (!bank) return res.status(404).json({ message: "Bank not found" });
    res.json(bank);
  } catch (err) {
    next(err);
  }
};

export const deleteBank = async (req, res, next) => {
  try {
    const bank = await Bank.findByIdAndDelete(req.params.id);
    if (!bank) return res.status(404).json({ message: "Bank not found" });
    res.json({ message: "Bank deleted" });
  } catch (err) {
    next(err);
  }
};
