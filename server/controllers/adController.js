



import Ad from "../models/Ad.js";

// GET ADS (PUBLIC + ADMIN)
export const getAds = async (req, res, next) => {
  try {
    const { slot, public: publicOnly } = req.query;
    const query = {};

    if (slot) query.slot = slot;

    if (publicOnly === "true") {
      query.isActive = true;
      const now = new Date();

      query.$and = [
        {
          $or: [
            { startDate: { $in: [null, undefined] } },
            { startDate: { $lte: now } },
          ],
        },
        {
          $or: [
            { endDate: { $in: [null, undefined] } },
            { endDate: { $gte: now } },
          ],
        },
      ];
    }

    const ads = await Ad.find(query).sort({ order: 1, createdAt: -1 });
    res.json(ads);
  } catch (err) {
    next(err);
  }
};

  // GET AD BY SLOT (public-facing single slot picker)
  export const getAdBySlot = async (req, res, next) => {
    try {
      const { slot } = req.params;
      const now = new Date();

      const query = { slot, isActive: true };
      query.$and = [
        {
          $or: [
            { startDate: { $in: [null, undefined] } },
            { startDate: { $lte: now } },
          ],
        },
        {
          $or: [
            { endDate: { $in: [null, undefined] } },
            { endDate: { $gte: now } },
          ],
        },
      ];

      const ad = await Ad.findOne(query).sort({ order: 1, createdAt: -1 });
      if (!ad) return res.status(404).json({ message: 'No active ad for slot' });
      res.json(ad);
    } catch (err) {
      next(err);
    }
  };

// GET AD BY ID
export const getAdById = async (req, res, next) => {
  try {
    const ad = await Ad.findById(req.params.id);
    if (!ad) return res.status(404).json({ message: "Ad not found" });
    res.json(ad);
  } catch (err) {
    next(err);
  }
};

// CREATE AD
export const createAd = async (req, res, next) => {
  try {
    const body = { ...req.body };

    // FIX: boolean conversion
    if (body.isActive !== undefined) {
      body.isActive = body.isActive === "true" || body.isActive === true;
    }

    if (req.file?.path) body.image = req.file.path;
    const ad = await Ad.create(body);
    res.status(201).json(ad);
  } catch (err) {
    next(err);
  }
};

// UPDATE AD
export const updateAd = async (req, res, next) => {
  try {
    const body = { ...req.body };

    if (body.isActive !== undefined) {
      body.isActive = body.isActive === "true" || body.isActive === true;
    }

    if (req.file?.path) body.image = req.file.path;
    const ad = await Ad.findByIdAndUpdate(req.params.id, body, { new: true });
    if (!ad) return res.status(404).json({ message: "Ad not found" });

    res.json(ad);
  } catch (err) {
    next(err);
  }
};

// DELETE AD
export const deleteAd = async (req, res, next) => {
  try {
    const ad = await Ad.findByIdAndDelete(req.params.id);
    if (!ad) return res.status(404).json({ message: "Ad not found" });
    res.json({ message: "Ad deleted" });
  } catch (err) {
    next(err);
  }
};
