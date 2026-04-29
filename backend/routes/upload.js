const express    = require("express");
const multer     = require("multer");
const path       = require("path");
const fs         = require("fs");
const { generateHash }   = require("../utils/hash");
const { uploadToIPFS }   = require("../utils/ipfs");
const { storeOnChain }   = require("../utils/blockchain");

const router  = express.Router();
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

router.post("/", upload.single("document"), async (req, res) => {
  const filePath = req.file?.path;

  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Step 1: generate SHA-256 hash
    const hash = await generateHash(filePath);

    // Step 2: upload file to IPFS via Pinata
    const ipfsCid = await uploadToIPFS(filePath, req.file.originalname);

    // Step 3: store hash + CID on blockchain
    let txResult = null;
    try {
      txResult = await storeOnChain(hash, ipfsCid);
    } catch (chainErr) {
      // Document may already exist — not a fatal error
      console.warn("Blockchain store warning:", chainErr.message);
    }

    // Step 4: clean up temp file
    fs.unlinkSync(filePath);

    res.json({
      success:         true,
      hash,
      filename:        req.file.originalname,
      size:            req.file.size,
      ipfsCid,
      ipfsUrl:         ipfsCid ? `https://gateway.pinata.cloud/ipfs/${ipfsCid}` : null,
      transactionHash: txResult?.transactionHash || null,
      blockNumber:     txResult?.blockNumber || null,
    });

  } catch (err) {
    // clean up file on error
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message || "Failed to process file" });
  }
});

module.exports = router;