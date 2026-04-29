const express = require("express");
const { verifyOnChain } = require("../utils/blockchain");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { hash } = req.body;
    if (!hash || hash.length !== 64) {
      return res.status(400).json({ error: "Invalid hash — must be 64 hex characters" });
    }

    const result = await verifyOnChain(hash);
    res.json(result);
  } catch (err) {
    console.error("Verify error:", err);
    res.status(500).json({ error: "Failed to verify document" });
  }
});

module.exports = router;