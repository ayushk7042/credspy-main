import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/image", async (req, res) => {
  try {
    const imageUrl = req.query.url;

    if (!imageUrl) {
      return res.status(400).json({ message: "Image URL required" });
    }

    const response = await axios.get(imageUrl, {
      responseType: "arraybuffer",
    });

    res.set("Content-Type", response.headers["content-type"]);
    res.send(response.data);
  } catch (err) {
    console.error("Proxy error:", err.message);
    res.status(500).json({ message: "Failed to fetch image" });
  }
});

export default router;



// import express from "express";
// import axios from "axios";
// import pLimit from "p-limit";

// const router = express.Router();
// const limit = pLimit(10); // max 10 concurrent image requests

// router.get("/image", async (req, res) => {
//   const imageUrl = req.query.url;

//   if (!imageUrl) {
//     return res.status(400).json({ message: "Image URL required" });
//   }

//   try {
//     await limit(async () => {
//       const response = await axios({
//         method: "get",
//         url: imageUrl,
//         responseType: "stream",
//         timeout: 10000,
//       });

//       res.setHeader("Content-Type", response.headers["content-type"]);
//       response.data.pipe(res);
//     });
//   } catch (err) {
//     console.error("Proxy error:", err.message);
//     res.status(500).json({ message: "Image fetch failed" });
//   }
// });

// export default router;

