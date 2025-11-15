import express from "express";
import multer from "multer";
import fetch from "node-fetch";

const router = express.Router();

// IMPORTANT: use memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.post("/detect-damage", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const buffer = req.file.buffer;
    const base64Image = buffer.toString("base64");

    const response = await fetch(
      "https://serverless.roboflow.com/vehicledamage-9pk53/workflows/find-damages",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          api_key: "dx37zKlGTzDOlbaPcE4y",
          inputs: {
            image: {
              type: "base64",
              value: base64Image,
            },
          },
        }),
      }
    );

    const result = await response.json();
    return res.json(result);
  } catch (error) {
    res.status(500).json({
      error: "Workflow error",
      details: error.message,
    });
  }
});

export default router;
