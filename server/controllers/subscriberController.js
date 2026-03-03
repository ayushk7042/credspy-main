import Subscriber from "../models/Subscriber.js";

export const subscribe = async (req, res, next) => {
  try {
    const { email, name } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });
    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (!existing.isActive) {
        existing.isActive = true;
        await existing.save();
        return res.json({ message: "Resubscribed successfully" });
      }
      return res.status(400).json({ message: "Already subscribed" });
    }
    await Subscriber.create({ email: email.toLowerCase(), name: name || "" });
    res.status(201).json({ message: "Subscribed successfully" });
  } catch (err) {
    next(err);
  }
};

export const getSubscribers = async (req, res, next) => {
  try {
    const subs = await Subscriber.find().sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    next(err);
  }
};

export const toggleSubscriber = async (req, res, next) => {
  try {
    const sub = await Subscriber.findById(req.params.id);
    if (!sub) return res.status(404).json({ message: "Subscriber not found" });
    sub.isActive = !sub.isActive;
    await sub.save();
    res.json(sub);
  } catch (err) {
    next(err);
  }
};
