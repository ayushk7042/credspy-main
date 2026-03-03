import Settings from "../models/Settings.js";

export const getAll = async (req, res, next) => {
  try {
    const list = await Settings.find();
    const obj = {};
    list.forEach((s) => (obj[s.key] = s.value));
    res.json(obj);
  } catch (err) {
    next(err);
  }
};

export const getByKey = async (req, res, next) => {
  try {
    const s = await Settings.findOne({ key: req.params.key });
    if (!s) return res.status(404).json({ message: "Setting not found" });
    res.json({ key: s.key, value: s.value });
  } catch (err) {
    next(err);
  }
};

export const set = async (req, res, next) => {
  try {
    const { key, value } = req.body;
    if (!key) return res.status(400).json({ message: "Key required" });
    const s = await Settings.findOneAndUpdate({ key }, { value }, { new: true, upsert: true });
    res.json(s);
  } catch (err) {
    next(err);
  }
};

export const setBulk = async (req, res, next) => {
  try {
    const pairs = req.body;
    if (!pairs || typeof pairs !== "object") return res.status(400).json({ message: "Object required" });
    for (const [key, value] of Object.entries(pairs)) {
      await Settings.findOneAndUpdate({ key }, { value }, { upsert: true });
    }
    const list = await Settings.find();
    const obj = {};
    list.forEach((s) => (obj[s.key] = s.value));
    res.json(obj);
  } catch (err) {
    next(err);
  }
};
